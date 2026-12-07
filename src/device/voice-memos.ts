import type { Menu } from './display'
import { readPreference, savePreference } from '../preferences'

// The key is the start time, so listing memos never loads their audio blobs.
async function memoStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open('ipod.voiceMemos', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('recordings')
    open.onsuccess = () => resolve(open.result)
    open.onerror = () => reject(open.error)
  })
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction('recordings', mode)
      const request = run(tx.objectStore('recordings'))
      tx.oncomplete = () => resolve(request.result)
      tx.onabort = () => reject(tx.error)
    })
  } finally {
    db.close()
  }
}

export function makeVoiceMemos(
  repaint: () => void,
  pauseMusic: () => void,
  onDeleted: (detail: Menu, confirm: Menu) => void,
) {
  const menu: Menu = { name: 'Voice Memos', children: [], prepare: open }
  const audio = new Audio()
  let ids: number[] = []
  let recorder: MediaRecorder | undefined
  let draft: Blob | undefined
  let requesting = false,
    saving = false,
    active = false
  let requestId = 0,
    playbackId = 0,
    started = 0,
    played: number | undefined
  let quality = readPreference('memoQuality') === 'Stereo' ? 'Stereo' : 'Mono'
  let status = ''
  const day = new Intl.DateTimeFormat('en-US', { month: 'numeric', day: 'numeric' })
  const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })
  const details = new Map<number, Menu>()
  function memoDetail(id: number): Menu {
    const existing = details.get(id)
    if (existing) return existing
    const name = day.format(id) + ' ' + time.format(id)
    const detail: Menu = { name }
    const confirm: Menu = { initialIndex: () => 0, name: 'Delete', heading: 'Delete ' + name + '?' }
    let deleting = false
    async function remove() {
      if (deleting) return
      deleting = true
      try {
        await memoStore('readwrite', (store) => store.delete(id))
      } catch {
        deleting = false
        confirm.heading = 'Could not delete. Retry?'
        render()
        return
      }
      if (played === id) stopPlayback()
      ids = ids.filter((key) => key !== id)
      details.delete(id)
      render()
      onDeleted(detail, confirm)
    }
    confirm.children = [
      { name: 'Cancel', action: () => 'back' },
      row('Delete', () => void remove()),
    ]
    detail.children = [row('Play', () => void play(id)), confirm]
    details.set(id, detail)
    return detail
  }
  function row(name: string, press: () => void, value?: string): Menu {
    return {
      name,
      value: () => value ?? '',
      action() {
        press()
        return 'stay'
      },
    }
  }
  function render() {
    if (requesting || saving)
      menu.children = [{ name: requesting ? 'Waiting for microphone…' : 'Saving…' }]
    else if (draft) menu.children = [row('Retry Save', () => void save()), { name: status }]
    else if (recorder) {
      const paused = recorder.state === 'paused'
      menu.children = [row(paused ? 'Resume' : 'Pause', toggle), row('Stop and Save', finish)]
    } else {
      menu.children = [
        row('Record Now', () => void record()),
        row(
          'Quality',
          () => {
            quality = quality === 'Mono' ? 'Stereo' : 'Mono'
            savePreference('memoQuality', quality)
            render()
          },
          quality === 'Stereo' ? 'High' : 'Low',
        ),
        ...ids.map(memoDetail),
      ]
      if (status) menu.children.splice(1, 0, { name: status })
    }
    if (active) repaint()
  }
  async function open() {
    active = true
    render()
    try {
      ids = (await memoStore('readonly', (store) => store.getAllKeys())).map(Number).reverse()
    } catch {
      status = 'Local storage unavailable'
    }
    render()
  }
  function stopPlayback() {
    playbackId++
    played = undefined
    audio.pause()
    const url = audio.getAttribute('src')
    if (url) {
      audio.removeAttribute('src')
      audio.load()
      URL.revokeObjectURL(url)
    }
  }
  async function play(id: number) {
    if (played === id && !audio.paused) {
      audio.pause()
      render()
      return
    }
    if (played !== id) stopPlayback()
    const token = ++playbackId
    try {
      if (played !== id) {
        const blob = await memoStore('readonly', (store) => store.get(id))
        if (!active || token !== playbackId) return
        audio.src = URL.createObjectURL(blob)
        played = id
      }
      pauseMusic()
      await audio.play()
    } catch {
      if (token === playbackId) {
        stopPlayback()
        status = 'Unable to play memo'
      }
    }
    render()
  }
  audio.onended = () => {
    stopPlayback()
    render()
  }
  function toggle(page: Menu = menu) {
    if (page !== menu) {
      for (const [id, detail] of details) if (detail === page) void play(id)
      return
    }
    if (recorder?.state === 'recording') recorder.pause()
    else if (recorder?.state === 'paused') recorder.resume()
    else if (played !== undefined) {
      void play(played)
      return
    }
    render()
  }
  async function save() {
    if (!draft || saving) return
    saving = true
    render()
    try {
      await memoStore('readwrite', (store) => store.add(draft, started))
      ids = [started, ...ids]
      draft = undefined
      status = ''
    } catch {
      status = 'Could not save locally'
    } finally {
      saving = false
      render()
    }
  }
  function finish() {
    if (recorder && recorder.state !== 'inactive') recorder.stop()
  }
  async function record() {
    if (requesting || recorder || saving || draft) return
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      status = 'Microphone unavailable'
      render()
      return
    }
    stopPlayback()
    requesting = true
    const token = ++requestId
    render()
    let stream: MediaStream | undefined
    try {
      const stereo = quality === 'Stereo'
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: { ideal: stereo ? 2 : 1 },
          sampleRate: { ideal: stereo ? 44100 : 22050 },
        },
      })
      if (token !== requestId) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      const mic = stream
      const session = new MediaRecorder(mic)
      const chunks: Blob[] = []
      session.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data)
      }
      session.onstop = () => {
        mic.getTracks().forEach((t) => t.stop())
        recorder = undefined
        if (chunks.length) {
          draft = new Blob(chunks, { type: session.mimeType || chunks[0].type })
          void save()
        } else {
          status = 'No audio recorded'
          render()
        }
      }
      pauseMusic()
      session.start()
      recorder = session
      started = Date.now()
      status = ''
    } catch (error) {
      stream?.getTracks().forEach((t) => t.stop())
      if (token === requestId)
        status =
          error instanceof DOMException && error.name === 'NotAllowedError'
            ? 'Microphone access denied'
            : 'Microphone unavailable'
    } finally {
      if (token === requestId) {
        requesting = false
        render()
      }
    }
  }
  function close() {
    active = false
    requestId++
    requesting = false
    finish()
    stopPlayback()
  }
  window.addEventListener('pagehide', close)
  return { menu, toggle, close }
}
