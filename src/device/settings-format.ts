import type { Menu } from './display'

const english =
  'Music|Photos|Videos|Extras|Settings|Shuffle Songs|Now Playing|About|Main Menu|Shuffle|Repeat|Volume Limit|Backlight Timer|Brightness|Audiobooks|EQ|Sound Check|Clicker|Date & Time|Contacts|Language|Legal|Reset All Settings|Off|On|Songs|Albums|One|All|Always On|Slower|Normal|Faster|Cancel|Reset|Reset Main Menu|Clock|Games|Calendar|Notes|Stopwatch|Screen Lock|Artists|Playlists|Genres|Composers|Sort|Display|Time|Time in Title|Set Time Zone|Set Date & Time|Year|Month|Day|Hour|Minute|Compilations'
const chinese =
  '音乐|照片|视频|附加功能|设置|随机播放歌曲|正在播放|关于|主菜单|随机播放|重复播放|音量限制|背光计时器|亮度|有声读物|均衡器|音量平衡|点按声|日期与时间|通讯录|语言|法律信息|还原所有设置|关|开|歌曲|专辑|单曲|全部|始终开启|较慢|正常|较快|取消|还原|还原主菜单|时钟|游戏|日历|备忘录|秒表|屏幕锁|表演者|播放列表|类型|作曲者|排序|显示|时间|标题栏显示时间|设置时区|设置日期与时间|年|月|日|小时|分钟|合辑'
const words = chinese.split('|')
export const chineseLabels = new Map(english.split('|').map((word, i) => [word, words[i]]))

export function makeDateSettings(
  now: () => Date,
  zone: () => string,
  setOffset: (delta: number) => void,
): Menu {
  const fields = ['Year', 'Month', 'Day', 'Hour', 'Minute'] as const
  const format = () =>
    Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone: zone(),
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23',
      })
        .formatToParts(now())
        .map((part) => [part.type, Number(part.value)]),
    )
  return {
    name: 'Set Date & Time',
    children: fields.map((name, i) => {
      const row: Menu = { name, value: () => String(format()[name.toLowerCase()]), children: [] }
      // Build the day list on entry so leap years and shorter months stay valid.
      row.prepare = () => {
        const f = format()
        const start = [1970, 1, 1, 0, 0][i]
        const end = [2099, 12, new Date(f.year, f.month, 0).getDate(), 23, 59][i]
        row.children = Array.from({ length: end - start + 1 }, (_, index) => {
          const n = index + start
          return {
            name: String(n),
            action() {
              const before = format(),
                after = { ...before, [name.toLowerCase()]: n }
              after.day = Math.min(after.day, new Date(after.year, after.month, 0).getDate())
              const instant = (v: Record<string, number>) =>
                Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute)
              setOffset(instant(after) - instant(before))
              return 'back'
            },
          }
        })
        row.initialIndex = () => Math.min(end - start, Math.max(0, f[name.toLowerCase()] - start))
      }
      return row
    }),
  }
}
