export const siteConfig = {
  title: "Люминт - Баны",
  logo: "/bans/logo.webp",
  favicon: "/bans/logo.webp",
  links: {
    github: "https://github.com/trassert/LumintoBans",
  },
  languages: {
    available: [
      "ru",
    ],
    default: "ru",
  },
  console: {
    name: "Консоль",
    uuid: "CONSOLE",
    icon: "/bans/console.webp",
    body: "/bans/console-body.webp",
    bust: "/bans/console-bust.webp",
  },
  defaultPlayerLookup: "Trassert",
  defaultSkin: {
    head: "/bans/steve-head.png",
    body: "/bans/steve-body.png",
    bust: "/bans/steve-bust.png",
  },
  bedrock: {
    enabled: false,
    prefix: "",
  },
  openGraph: {
    dateFormat: "yyyy-MM-dd hh:mm:ss",
    pages: {
      main: {
        description: `
        Веб-интерфейс наказаний.

        Всего наказаний: {total}

          🚫 Баны: {bans}
          🔇 Муты: {mutes}
          ⚠️ Варны: {warns}
          ❌ Кики: {kicks}
        `
      },
      history: {
        description: `
        Всего наказаний: {total}

          🚫 Баны: {bans}
          🔇 Муты: {mutes}
          ⚠️ Варны: {warns}
          ❌ Кики: {kicks}
        `
      },
      player: {
        description: `
        Наказания игрока {name}.

        Всего наказаний: {total}

          🚫 Баны: {bans}
          🔇 Муты: {mutes}
          ⚠️ Варны: {warns}
          ❌ Кики: {kicks}
        `,
        bans: {
          description: `
          Баны игрока {name}.

          Всего банов: {total}
          `,
        },
        mutes: {
          description: `
          Муты игрока {name}.

          Всего мутов: {total}
          `,
        },
        warns: {
          description: `
          Варны игрока {name}.

          Всего варнов: {total}
          `,
        },
        kicks: {
          description: `
          Кики игрока {name}.

          Всего киков: {total}
          `,
        },
      },
      bans: {
        description: "Всего банов: {total}"
      },
      mutes: {
        description: "Всего мутов: {total}"
      },
      warns: {
        description: "Всего варнов: {total}"
      },
      kicks: {
        description: "Всего киков: {total}"
      },
    },
    punishments: {
      ban: {
        description: `
        👤 Игрок: {name}
        👮 Персонал: {staff}

        📜 Причина: {reason}
        🕒 Дата: {time}
        ⌛ Длительность: {duration}
        `
      },
      mute: {
        description: `
        👤 Игрок: {name}
        👮 Персонал: {staff}

        📜 Причина: {reason}
        🕒 Дата: {time}
        ⌛ Длительность: {duration}
        `
      },
      warn: {
        description: `
        👤 Игрок: {name}
        👮 Персонал: {staff}

        📜 Причина: {reason}
        🕒 Дата: {time}
        `
      },
      kick: {
        description: `
        👤 Игрок: {name}
        👮 Персонал: {staff}

        📜 Причина: {reason}
        🕒 Дата: {time}
        `
      }
    }
  }
}
