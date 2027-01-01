import { translate } from "@docusaurus/Translate"
import { HostingProvider, PortSource } from "../types/providers"

// See HOSTING_PROVIDERS.md for how to add or update a hosting provider.
// Only add strings where the generated steps are not enough: the setup guide already covers downloading and placing
// the jar, the config changes for the given ports, and what players enter to connect.

// Ways to get a port. The setup guide adds which config option to set it as.
const ports: Record<string, PortSource> = {
    assign: {
        obtain: translate({
            id: 'providers.ports.assign',
            message: "Assign a port in your host's panel, open for both TCP and UDP."
        })
    },
    allocated: {
        obtain: translate({
            id: 'providers.ports.allocated',
            message: "Pick an available port from the ports allocated to your server, open for both TCP and UDP."
        })
    },
    askHost: {
        obtain: translate({
            id: 'providers.ports.ask_host',
            message: "Ask your host for a port that is open for both TCP and UDP."
        })
    },
    // For hosts we have no NetherNet details on, which used to share the Java server's port
    newPort: {
        obtain: translate({
            id: 'providers.ports.new_port',
            message: "Open a new port in your server panel, open for both TCP and UDP, or ask your host for one if the panel has no option for it."
        })
    },
    // For hosts that configure Geyser themselves: the port players connect with
    fromHost: {
        obtain: translate({
            id: 'providers.ports.from_host',
            message: "The Bedrock port your host shows you."
        })
    }
}

const javaAddressInstruction = translate({
    id: 'providers.config.templates.java_address',
    message: "Set `address` in the `bedrock` section to the public address of the Java server."
});

const otherInstructions = {
    dedicatedIp: translate({
        id: 'providers.config.templates.custom_port_dedicated_ip',
        message: "This host may only give out a separate port with a dedicated IP address."
    })
}

const warnings = {
    ovhFirewallMisconfiguration: translate({
        id: 'providers.warnings.ovh_firewall_misconfig',
        message: "To fix random `Unable to Connect` issues, see [here](/wiki/geyser/port-forwarding/#ovh-and-soyoustart)."
    })
}

const customInstallLocations = {
    plugin_list: translate({
        id: 'providers.config.templates.install_location.plugin_list',
        message: "Install Geyser through the plugin or mod list provided by the host."
    }),
    enable_bedrock_crossplay_option: translate({
        id: 'providers.config.templates.install_location.enable_bedrock_crossplay',
        message: "Select the 'Enable Bedrock crossplay?' option when changing your server software to automatically install and configure Geyser and Floodgate."
    }),
    settings_tab_bedrock_crossplay: translate({
        id: 'providers.config.templates.install_location.settings_tab_bedrock_crossplay',
        message: "In the Settings tab of the server panel, turn on 'Bedrock crossplay' and restart the server."
    }),
    crossplay_tab: translate({
        id: 'providers.config.templates.install_location.crossplay_tab',
        message: "In the Crossplay tab of the server panel, click 'Enable crossplay' and restart the server."
    })
}

const infos = {
    installed_by_default: translate({
        id: 'providers.config.templates.info.geyser_installed_by_default',
        message: "Geyser is installed and configured on all servers by default."
    }),
    auto_migrated_to_nethernet: translate({
        id: 'providers.config.templates.info.auto_migrated_to_nethernet',
        message: "Existing servers are automatically migrated to NetherNet."
    })
}

const onlyServesRegion = (region: string) => translate({
    id: 'providers.config.templates.info.only_serves_region',
    message: "This host only provides service in {region}."
}, { region });

export const providersData: HostingProvider[] = [
    {
        name: '4Netplayers',
        url: 'https://www.4netplayers.com/',
        updated: '2026-10-30',
        links: {
            support: 'https://www.4netplayers.com/support/'
        },
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'Akliz',
        url: 'https://www.akliz.net/',
        updated: '2026-10-21',
        links: {
            article: "https://help.akliz.net/docs/setup-geyser-on-a-spigot-server",
            discord: "https://www.akliz.net/discord"
        },
        config: { udp: ports.assign }
    },
    {
        name: 'AnkSOFT',
        url: 'https://www.anksoft.net/',
        updated: '2026-12-30',
        links: {
            article: 'https://www.anksoft.net/blog/minecraft-sunucu-kiralama-java-ve-bedrock-sunucu-birlestirme-geysermc-floodgate-kurulumu',
            support: 'https://www.anksoft.net/ticket',
            discord: 'https://discord.gg/kGwcKQKYXa'
        },
        config: {
            udp: ports.assign,
            notes: [
                translate({
                    id: 'providers.provider.anksoft.config.other',
                    message: "Ports are added in the Network tab of the AnkSOFT game panel with 'Create Allocation'. If your plan does not include an additional port, contact AnkSOFT support to get one."
                })
            ]
        }
    },
    {
        name: 'Anvil-MC',
        url: 'https://anvil-mc.com/',
        updated: '2026-10-20',
        links: {
            article: 'https://anvil-mc.com/blog/minecraft-java-bedrock-crossplay-geyser',
            discord: 'https://discord.gg/3gQW23CXkM'
        },
        install: translate({
            id: 'providers.provider.anvil_mc.install',
            message: "In the Network section of your server's settings, turn on 'Bedrock Support' and restart the server."
        }),
        config: { preconfigured: true, port: ports.fromHost },
        // Bedrock players use a different address than Java players
        connect: translate({
            id: 'providers.provider.anvil_mc.connect',
            message: "Use the address and port shown next to 'BEDROCK IP' in the Anvil-MC app, not the Java address."
        })
    },
    {
        name: 'Apex Hosting',
        url: 'https://apexminecrafthosting.com/',
        updated: '2026-07-10',
        links: {
            article: "https://apexminecrafthosting.com/geysermc/",
            support: "https://apexminecrafthosting.com/support/",
            discord: 'https://discord.apexminecrafthosting.com/'
        },
        install: translate({
            id: 'providers.provider.apex_hosting.install',
            message: "Go to the Customizations tab in the panel and select 'Enabled' under the 'Geyser Auto Installer' option."
        }),
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Aquatis',
        url: 'https://aquatis.host/',
        updated: '2025-03-22',
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'Arth Hosting',
        url: 'https://arthmc.xyz/',
        updated: '2026-07-10',
        links: { discord: 'https://discord.com/invite/jUeNm7UvKy' },
        install: infos.installed_by_default,
        config: { preconfigured: true, port: ports.fromHost, confirmed: false }
    },
    {
        name: 'Astrol Nodes',
        url: 'https://astrolnodes.net/',
        updated: '2026-10-23',
        links: {
            article: 'https://astrolnodes.net/en/kb/servidores-minecraft/crossplay-java-y-bedrock',
            support: 'https://astrolnodes.net/en/kb',
            discord: 'https://discord.gg/4CkBtDpTYq'
        },
        install: translate({
            id: 'providers.provider.astrol_nodes.install',
            message: "Open the Crossplay page of your server in the panel and click 'Enable crossplay'. The server restarts with Geyser and Floodgate installed and configured, and the page shows the address and port Bedrock players use."
        }),
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'Aternos',
        url: 'https://aternos.org/',
        links: {
            article: "https://support.aternos.org/hc/en-us/articles/39155890785053-NetherNet-protocol-Minecraft-Bedrock-Edition",
            support: 'https://support.aternos.org/',
            discord: "https://discord.aternos.org/"
        },
        open_collaboration: {
            tier: 'bronze'
        },
        install: customInstallLocations.plugin_list,
        // Aternos runs NetherNet on 19132 for all servers, and keeps RakNet on the old port while it exists
        config: { preconfigured: true, port: 19132 },
        notices: {
            info: translate({
                id: 'providers.provider.aternos.info',
                message: "Aternos automatically installs the latest version of Geyser and Floodgate, but does not auto update it. To update, reinstall the plugin (no need to uninstall Geyser/deleting the plugin files)."
            }),
            warn: translate({
                id: 'providers.provider.aternos.warn',
                message: "You *must* use port 19132 when connecting on bedrock, using your server's port no longer works after the NetherNet update."
            })
        },
        proxies_unsupported: true
    },
    {
        name: 'AxentHost',
        url: 'https://axenthost.com/games/minecraft/',
        updated: '2026-07-10',
        links: {
            article: 'https://axenthost.com/knowledgebase/categories/minecraft/create-a-crossplay-server-with-geyser/',
            discord: 'https://discord.axenthost.com/'
        },
        install: translate({
            id: 'providers.provider.axenthost.install',
            message: "Select GeyserMC in the Variants tab. This reinstalls the server with Paper and Geyser."
        }),
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'BagueToast',
        url: 'https://baguetoast.com/games/minecraft',
        updated: '2026-12-29',
        links: {
            article: 'https://wiki.baguetoast.com/guides-jeux/minecraft/#crossplay--jouer-avec-des-consoles-et-mobiles',
            discord: 'https://discord.gg/xjgyqr3hKw'
        },
        install: translate({
            id: 'providers.provider.baguetoast.install',
            message: "Choose the 'Java + Bedrock (crossplay)' edition when ordering your server, or select it later on the 'Changer de jeu ou de version' page of the panel."
        }),
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'BedrockHost',
        url: 'https://bedrockhost.pl/',
        updated: '2026-11-02',
        links: {
            article: 'https://bedrockhost.pl/w/geyser-czyli-serwer-minecraft-java-i-bedrock-w-jednym',
            support: 'https://bedrockhost.pl/kontakt'
        },
        install: translate({
            id: 'providers.provider.bedrockhost.install',
            message: "In the hosting panel, go to install new engine > Ready-made solutions and select Geyser."
        }),
        config: { preconfigured: true, port: 19132 },
    },
    {
        name: 'Birdflop',
        url: 'https://birdflop.com/',
        updated: '2025-03-22',
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'BisectHosting',
        url: 'https://www.bisecthosting.com/',
        updated: '2026-10-27',
        links: {
            article: 'https://help.bisecthosting.com/hc/en-us/articles/40526648951707-How-to-Install-Geyser-and-FloodGate-on-a-Minecraft-Server'
        },
        config: { preconfigured: true, port: {obtain: (ports.fromHost as { obtain: string }).obtain + " " + translate({
            id: 'providers.config.bisecthosting.port',
            message: "On a dedicated IP plan, you can allocate and use 19132 instead."
        })}},
        install: translate({
            id: 'providers.config.bisecthosting.install',
            message: "Install Geyser by heading to the Startup tab and turn on `Enable Geyser`. Keeping this option enabled will keep Geyser auto-updated."
        })
    },
    {
        name: 'Bloom.Host',
        url: 'https://www.bloom.host/',
        updated: '2026-10-27',
        links: { article: 'https://docs.bloom.host/nethernet#geysermc' },
        config: { udp: ports.assign },
        extra_step: translate({
            id: 'providers.config.bloomhost.extra_step',
            message: "Route players through TLS for a HTTPS setup, see [their guide](https://docs.bloom.host/ports-and-connections#players-through-the-tls-proxy) for more details on how."
        })
    },
    {
        name: 'CloudNord',
        url: 'https://cloudnord.net/',
        updated: '2026-11-09',
        links: {
            article: 'https://cloudnord.net/knowledgebase/79/Bedrock-players-and-NetherNet-Minecraft-Bedrock-26-60.html',
            support: 'https://cloudnord.net/contact',
            discord: 'https://cloudnord.net/discord'
        },
        install: customInstallLocations.plugin_list,
        config: { udp: ports.assign },
        notices: { info: infos.auto_migrated_to_nethernet }
    },
    {
        name: 'Clovux',
        url: 'https://clovux.net/',
        updated: '2024-12-23',
        config: {
            udp: 19132,
            confirmed: false,
            notes: [javaAddressInstruction]
        }
    },
    {
        name: 'ConsulHosting',
        url: 'https://consulhosting.com/minecraft-server-hosting/',
        updated: '2026-08-08',
        links: { article: 'https://consulhosting.com/help/install-geysermc/' },
        install: translate({
            id: 'providers.provider.consulhosting.install',
            message: "Install GeyserMC from the Software section of your server panel."
        }),
        config: { preconfigured: true, port: ports.fromHost, confirmed: false }
    },
    {
        name: 'Craft-Hosting',
        url: 'https://craft-hosting.ru/',
        updated: '2025-03-22',
        config: { udp: ports.newPort, confirmed: false },
        notices: { info: onlyServesRegion('Russia') }
    },
    {
        name: 'CraftLands Hosting',
        url: 'https://craftlands.host/minecraft-servers',
        updated: '2026-10-16',
        links: {
            article: 'https://craftlands.host/docs/minecraft/how-to-setup-geyser-on-your-minecraft-server',
            support: 'https://craftlands.host/contact',
            discord: 'https://discord.craftlands.host'
        },
        install: customInstallLocations.enable_bedrock_crossplay_option,
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'CreeperHost',
        url: 'https://www.creeperhost.net/',
        updated: '2026-07-10',
        links: { discord: 'https://discord.gg/cJTYkdmbgy' },
        install: translate({
            id: 'providers.provider.creeperhost.install',
            message: "Enable Geyser in the control panel."
        }),
        config: { preconfigured: true, port: ports.fromHost, confirmed: false }
    },
    {
        name: 'Cubes Hosting',
        url: 'https://www.cubes.host/',
        updated: '2026-07-10',
        links: { support: 'https://cubes.host/client/submitticket.php', discord: 'https://discord.gg/K8XzK4RqUH' },
        install: customInstallLocations.plugin_list,
        config: {
            preconfigured: true,
            port: {
                obtain: translate({
                    id: 'providers.provider.cubes_hosting.port',
                    message: "The port shown in the server console."
                })
            },
            confirmed: false
        },
        notices: {
            info: translate({
                id: 'providers.provider.cubes_hosting.info',
                message: "Geyser-Standalone can be set up through a support ticket."
            })
        }
    },
    {
        name: 'DedicatedMC',
        url: 'https://dedicatedmc.io/',
        updated: '2024-12-23',
        links: { article: 'https://docs.dedicatedmc.io/plugins-mods/how-to-install-geysermc/' },
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'ElfIDC',
        url: 'https://www.elfidc.com/',
        updated: '2024-12-23',
        install: translate({
            id: 'providers.provider.elfidc.custom',
            message: "When placing an order, choose Paper/Spigot + Geyser, which will automatically install the Geyser plugin."
        }),
        config: { udp: ports.newPort, confirmed: false },
        notices: { info: onlyServesRegion('China') }
    },
    {
        name: 'EnviroMC',
        url: 'https://enviromc.host/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'exaroton',
        url: 'https://exaroton.com/',
        links: {
            article: "https://support.exaroton.com/hc/en-us/articles/39157467467165-NetherNet-protocol-Minecraft-Bedrock-Edition",
            discord: 'https://discord.gg/exaroton'
        },
        open_collaboration: {
            tier: 'bronze'
        },
        install: customInstallLocations.plugin_list,
        // Same setup as Aternos: NetherNet runs on 19132 for all servers
        config: { preconfigured: true, port: 19132 },
        notices: {
            warn: translate({
                id: 'providers.provider.exaroton.warn',
                message: "You *must* use port 19132 when connecting on bedrock, using your server's port no longer works after the NetherNet update."
            })
        }
    },
    {
        name: 'ExtraVM',
        url: 'https://extravm.com/',
        updated: '2024-12-23',
        config: {
            udp: 19132,
            confirmed: false,
            notes: [javaAddressInstruction]
        }
    },
    {
        name: 'Eytak',
        url: 'https://eytak.com/minecraft',
        updated: '2026-11-12',
        links: {
            article: 'https://eytak.com/minecraft/crossplay',
            support: 'https://eytak.com/contact',
            discord: 'https://discord.gg/eytak'
        },
        install: translate({
            id: 'providers.provider.eytak.install',
            message: "In the Extra ports section of your server in the Eytak panel, turn on 'Bedrock support'. Geyser runs on Eytak's side, so do not install the Geyser plugin yourself."
        }),
        // Geyser runs at the node edge with transport=both: RakNet on UDP 19132,
        // NetherNet with built-in signaling on TCP 19132 and WebRTC on UDP 19133.
        config: { preconfigured: true, port: 19132 },
        notices: {
            info: translate({
                id: 'providers.provider.eytak.info',
                message: "Bedrock support works on Paper, Purpur and Spigot servers. Floodgate is installed on your server when you turn it on."
            })
        },
        proxies_unsupported: true
    },
    {
        name: 'FadeHost',
        url: 'https://fadehost.com/',
        updated: '2024-12-23',
        config: {
            udp: ports.askHost,
            confirmed: false,
            notes: [otherInstructions.dedicatedIp]
        }
    },
    {
        name: 'FakaHeda',
        url: 'https://fakaheda.eu/',
        updated: '2025-03-22',
        config: { udp: ports.allocated, confirmed: false }
    },
    {
        name: 'FalixNodes',
        url: 'https://falixnodes.net/',
        updated: '2026-07-09',
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'Ferox Hosting',
        url: 'https://feroxhosting.nl',
        updated: '2025-03-22',
        links: { article: "https://feroxhosting.nl/kb/" },
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'Fluctis Hosting',
        url: 'https://fluctishosting.com',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Flux',
        url: 'https://runonflux.com/games/minecraft',
        updated: '2026-10-16',
        links: {
            article: 'https://runonflux.com/games/minecraft/java-vs-bedrock',
            support: 'https://runonflux.com/games/minecraft/support',
            discord: 'https://discord.gg/runonflux'
        },
        install: customInstallLocations.plugin_list,
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'FREAKHOSTING',
        url: 'https://freakhosting.com/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'FreaksMC',
        url: 'https://freaksmc.com/',
        updated: '2026-12-26',
        links: {
            article: 'https://freaksmc.com/blog/set-up-geyser-crossplay',
            discord: 'https://discord.gg/mpEBKqGbuS'
        },
        install: translate({
            id: 'providers.provider.freaksmc.install',
            message: "Open the Bedrock tab on your server's page in the panel and click 'Add Bedrock crossplay'."
        }),
        config: { preconfigured: true, port: ports.fromHost },
        notices: { info: onlyServesRegion('the US and Canada') }
    },
    {
        name: 'FreeMcServer.net',
        url: 'https://freemcserver.net',
        updated: '2025-12-14',
        install: customInstallLocations.plugin_list,
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'GameHosting.it',
        url: 'https://www.gamehosting.it/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'GameServerKings',
        url: 'https://www.gameserverkings.com/games/minecraft/',
        updated: '2026-12-07',
        links: {
            article: 'https://www.gameserverkings.com/knowledge-base/minecraft/geyser-crossplay/',
            support: 'https://www.gameserverkings.com/contact/'
        },
        config: { udp: ports.allocated }
    },
    {
        name: 'GGServers',
        url: 'https://ggservers.com',
        updated: '2026-07-10',
        links: {
            article: 'https://ggservers.com/knowledgebase/article/how-to-set-up-and-use-geyser-plugin/',
            discord: 'https://discord.gg/ggservers'
        },
        install: customInstallLocations.plugin_list,
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'GPortal',
        url: 'https://www.g-portal.com/',
        updated: '2025-10-29',
        config: {
            udp: {
                obtain: translate({
                    id: 'providers.provider.gportal.description',
                    message: "Pick a port based on your query port. Scheme: Query port: xxx65. The ports from xxx66 to xxx70 are available. For example, if your query port is 12365, then Geyser can only run under the port range 12366-12370."
                })
            },
            confirmed: false,
            notes: [javaAddressInstruction]
        }
    },
    {
        name: 'HaskHosting',
        url: 'https://haskhosting.com.br/en/',
        updated: '2026-12-30',
        links: {
            article: 'https://haskhosting.com.br/en/guides/bedrock-players/',
            support: 'https://cliente.haskhosting.com.br/submitticket.php',
            discord: 'https://discord.haskhosting.com.br/'
        },
        install: customInstallLocations.plugin_list,
        config: { udp: ports.askHost }
    },
    {
        name: 'Hicoria',
        url: 'https://hicoria.com/en/',
        updated: '2025-03-22',
        config: { udp: ports.allocated, confirmed: false }
    },
    {
        name: 'Host Havoc',
        url: 'https://hosthavoc.com/minecraft',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Hosterfy',
        url: 'https://www.hosterfy.com/',
        updated: '2024-12-23',
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'HostEZ',
        url: 'https://hostez.io/minecraft',
        updated: '2025-03-22',
        config: {
            udp: {
                obtain: translate({
                    id: 'providers.provider.hostez.config.port',
                    message: "Add 1 to the port you were assigned (e.g. 25565 -> 25566)."
                })
            },
            confirmed: false,
            notes: [
                translate({
                    id: 'providers.provider.hostez.config.other',
                    message: "Different ports can be set in the Allocations tab. Premium products with a dedicated IP can use the default port (19132)."
                })
            ]
        }
    },
    {
        name: 'Hosting-Minecraft',
        url: 'https://hosting-minecraft.pro/',
        updated: '2025-10-29',
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'HumbleServers',
        url: 'https://humbleservers.com/',
        updated: '2025-10-29',
        config: { udp: ports.allocated, confirmed: false }
    },
    {
        name: 'KaasHosting',
        url: 'https://www.kaashosting.nl/minecraft-servers',
        updated: '2026-07-10',
        links: {
            article: 'https://www.kaashosting.nl/help/nl/minecraft/hoe-maak-ik-mijn-minecraft-server-crossplay-met-geysermc',
            discord: 'https://kaas.gg/discord'
        },
        install: customInstallLocations.plugin_list,
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'KeKsHost',
        url: 'https://kekshost.com/en/',
        updated: '2024-12-23',
        config: { udp: 19132, confirmed: false }
    },
    {
        name: 'Kinetic Hosting',
        url: 'https://kinetichosting.net/',
        updated: '2025-10-29',
        links: { article: 'https://www.kinetichosting.net/articles/minecraft-java/plugins/geyser' },
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: "King's Domain",
        url: 'https://kingsdomain.uk/',
        updated: '2026-12-24',
        links: {
            article: 'https://kingsdomain.uk/docs/minecraft-java#second-port',
            support: 'https://dash.kingsdomain.uk/support/new',
            discord: 'https://discord.gg/king-s-domain-hosting-743177886512709743'
        },
        config: { udp: ports.assign }
    },
    {
        name: 'KraftHost',
        url: 'https://krafthost.com/',
        updated: '2027-01-01',
        links: {
            article: 'https://krafthost.com/docs/crossplay-geyser',
            support: 'https://krafthost.com/support',
            discord: 'https://krafthost.com/discord'
        },
        install: translate({
            id: 'providers.provider.krafthost.install',
            message: "Crossplay is ticked by default when you order a Paper, Purpur or Fabric server, so Geyser and Floodgate are installed and configured with the first install. On an existing server, press 'Turn on crossplay' under Ports and connections and restart the server."
        }),
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'Lilypad',
        url: 'https://lilypad.gg',
        updated: '2026-10-28',
        links: { article: "https://lilypad.gg/bedrock", discord: "https://lilypad.gg/discord" },
        install: customInstallLocations.enable_bedrock_crossplay_option,
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'MACO Core',
        url: 'https://macocore.com/',
        updated: '2026-12-15',
        links: {
            article: 'https://macocore.com/blog/how-to-let-bedrock-players-join-a-java-minecraft-server',
            discord: 'https://discord.gg/44EhktnmGa'
        },
        install: translate({
            id: 'providers.provider.maco_core.install',
            message: "In the Bedrock tab of the server panel, click 'Allow Bedrock players' and restart the server."
        }),
        config: { preconfigured: true, port: ports.fromHost },
        notices: {
            info: translate({
                id: 'providers.provider.maco_core.info',
                message: "Works on Paper and Purpur 1.20.5 to 26.3, and on Fabric and NeoForge 26.3. Modpacks, Vanilla and Forge are not supported. The Bedrock port is one of your server's extra ports, shown in the Bedrock tab."
            })
        }
    },
    {
        name: 'MC-HOST24.de',
        url: 'https://mc-host24.de/',
        links: {
            article: 'https://docs.mc-host24.de/docs/minecraft-server/bedrock-spieler',
            discord: 'https://discord.mc-host24.de/'
        },
        updated: '2026-12-15',
        config: {
            udp: {
                obtain: translate({
                    id: 'providers.provider.mc-host24.port',
                    message: "Open an additional port in the 'My Servers' tab of the main panel under 'MANAGE PORTS' (https://mc-host24.de/myservers#gameserver). All opened ports support UDP and TCP."
                    })
                }
        }
    },
    {
        name: 'MCHosts',
        url: 'https://mchosts.com.au/',
        updated: '2026-10-18',
        links: {
            article: 'https://mchosts.com.au/knowledgebase/bedrock-edition-geyser-mc',
            support: 'https://mchosts.com.au/support'
        },
        install: translate({
            id: 'providers.provider.mchosts.install',
            message: "Open the Connections tab of the control panel, expand 'Bedrock Edition' and click 'Enable Bedrock Support'. The server restarts with Geyser and Floodgate installed and configured."
        }),
        config: { preconfigured: true, port: 19132 },
        notices: { info: onlyServesRegion('Australia') }
    },
    {
        name: 'MCPEhost.ru',
        url: 'https://mcpehost.ru',
        updated: '2025-10-29',
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'MCServerHost',
        url: 'https://www.mcserverhost.com/',
        updated: '2026-09-25',
        links: {
            article: 'https://www.mcserverhost.com/community/tutorials/how-to-set-up-a-minecraft-java-and-bedrock-crossplay-server-with-mcserverhost',
            discord: 'https://discord.gg/mcserverhost'
        },
        install: translate({
            id: 'providers.provider.mcserverhost.install',
            message: "In the Software tab of the server panel, turn on 'Bedrock crossplay' and restart the server."
        }),
        config: { preconfigured: true, port: 19132, confirmed: false }
    },
    {
        name: 'Meloncube',
        url: 'https://www.meloncube.net/',
        updated: '2024-12-23',
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'Minecraft-Hosting.pro',
        url: 'https://www.minecraft-hosting.pro/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Minefort',
        url: 'https://minefort.com/',
        updated: '2026-07-10',
        links: { support: 'https://minefort.com/support', discord: 'https://discord.minefort.com/' },
        config: { preconfigured: true, port: ports.fromHost, confirmed: false },
        extra_step: translate({
            id: 'providers.provider.minefort.additional_step',
            message: "Go to the server dashboard under 'Connect Support', and enable the 'Allow Bedrock' option."
        }),
        connect: translate({
            id: 'providers.provider.minefort.connect_instructions',
            message: "Connect via `play.minefort.com` and join using `/server [servername]`, or connect directly via `[servername].minefort.com`."
        })
    },
    {
        name: 'Minehost',
        url: 'https://www.minehost.com/',
        updated: '2026-09-25',
        install: translate({
            id: 'providers.provider.minehost.install',
            message: "In the Software tab of the server panel, turn on 'Minecraft Bedrock support' and restart the server."
        }),
        config: { preconfigured: true, port: 19132, confirmed: false }
    },
    {
        name: 'Minehut',
        url: 'https://minehut.com/',
        updated: '2026-07-10',
        links: { discord: 'https://discord.gg/cCyEeUs' },
        config: { preconfigured: true, port: ports.fromHost, confirmed: false },
        connect: translate({
            id: 'providers.provider.minehut.connect_instructions',
            message: "Connect via `bedrock.minehut.com` and do `/join [servername]`, or connect directly via `[servername].bedrock.minehut.gg`."
        })
    },
    {
        name: 'MineStrator',
        url: 'https://minestrator.com/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Modrinth Hosting',
        url: 'https://modrinth.com/hosting',
        updated: '2026-03-07',
        links: { article: 'https://support.modrinth.com/en/articles/10986613-adding-geyser-to-your-server' },
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'MyArena',
        url: 'https://www.myarena.ru/',
        updated: '2024-03-03',
        config: { udp: 'java', confirmed: false },
        notices: {
            unsupported: translate({
                id: 'providers.provider.myarena.description',
                message: "Does seem to be working, but the Java version is too old in order for Geyser to run properly."
            })
        }
    },
    {
        name: 'NFOservers',
        url: 'https://nfoservers.com/',
        updated: '2025-11-17',
        config: {
            udp: 19132,
            confirmed: false,
            notes: [javaAddressInstruction]
        },
        notices: {
            info: translate({
                id: 'providers.provider.nfoservers.info',
                message: "You can also run Geyser-Standalone separately on an Unmanaged VDS."
            })
        }
    },
    {
        name: 'NiCraft',
        url: 'https://www.ni-host.com/',
        updated: '2025-10-29',
        config: { udp: 'java', confirmed: false },
        notices: {
            unsupported: translate({
                id: 'providers.provider.nicraft.description',
                message: "Nicraft does not provide Bedrock support, and is affected by a [firewall configuration issue](/wiki/geyser/port-forwarding/#ovh-and-soyoustart), which prohibits most players from joining."
            })
        }
    },
    {
        name: 'Nitrado',
        url: 'https://nitrado.net',
        updated: '2025-03-22',
        links: { article: 'https://wiki.nitrado.net/en/How_to_install_GeyserMC_and_Floodgate' },
        config: {
            udp: {
                obtain: translate({
                    id: 'providers.provider.nitrado.config.port',
                    message: "Add 4 to the port of the Java server."
                })
            },
            confirmed: false
        }
    },
    {
        name: 'Nodecraft',
        url: 'https://nodecraft.com/',
        updated: '2026-10-16',
        links: {
            article: 'https://nodecraft.com/support/games/minecraft/setup/setting-up-geyser-and-floodgate-for-java-bedrock-crossplay',
            support: 'https://nodecraft.com/support'
        },
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'NolimitHost',
        url: 'https://nolimithost.cc',
        updated: '2026-07-09',
        links: { article: 'https://nolimithost.cc/docs/minecraft/geyser' },
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'OMGServ',
        url: 'https://www.omgserv.com/en/',
        updated: '2026-07-10',
        install: translate({
            id: 'providers.provider.omgserv.install',
            message: "Select Geyser in the Install Menu to install it automatically. You can enable Floodgate in the server properties on the dashboard."
        }),
        config: { preconfigured: true, port: ports.fromHost, confirmed: false }
    },
    {
        name: 'PaperNodes',
        url: 'https://papernodes.com/',
        updated: '2024-12-23',
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'PebbleHost',
        url: 'https://pebblehost.com/',
        updated: '2026-10-17',
        links: {
            article: 'https://help.pebblehost.com/en/minecraft/how-to-install-geyser-and-floodgate-onto-your-minecraft-server',
            discord: 'https://pebblehost.com/r/discord'
        },
        config: {
            udp: ports.assign,
            notes: [
                translate({
                    id: 'providers.provider.pebblehost.config.other',
                    message: "Servers with a Dedicated IP (port 25565) can use port 19132 instead of needing to add an additional port. All ports are UDP and TCP enabled by default."
                })
            ]
        }
    },
    {
        name: 'PepeHost',
        url: 'https://pepehost.eu/',
        updated: '2026-12-01',
        links: {
            article: 'https://pepehost.eu/en/guides/minecraft/minecraft-java-bedrock-crossplay/',
            discord: 'https://dc.pepehost.pl/'
        },
        config: {
            udp: ports.assign,
            notes: [
                translate({
                    id: 'providers.provider.pepehost.config.subdomain',
                    message: "Bedrock players can also join with the free subdomain from the Subdomain tab of the panel and the default port 19132."
                })
            ]
        }
    },
    {
        name: 'Physgun',
        url: 'https://physgun.com/',
        updated: '2026-07-10',
        links: { discord: 'https://physgun.com/discord' },
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'PiglinHost',
        url: 'https://piglinhost.com/',
        updated: '2026-07-10',
        links: { support: 'https://billing.piglinhost.com/submitticket.php?step=2&deptid=5', discord: 'https://discord.gg/piglinhost' },
        config: { preconfigured: true, port: ports.fromHost, confirmed: false },
        notices: {
            info: translate({
                id: 'providers.provider.config.other',
                message: "If you did not order the server from the [cross-platform servers page](https://piglinhost.com/minecraft-java-hosting.html), contact the support for help with Geyser setup."
            })
        }
    },
    {
        name: 'Pixly',
        url: 'https://pixly.gg/',
        updated: '2026-10-20',
        links: {
            article: 'https://pixly.gg/blog/java-bedrock-crossplay-geyser-floodgate/',
            discord: 'https://discord.gg/pixly'
        },
        install: customInstallLocations.settings_tab_bedrock_crossplay,
        config: { preconfigured: true, port: 19132 },
        proxies_unsupported: true
    },
    {
        name: 'PlanetNode',
        url: 'https://planetnode.net',
        updated: '2026-11-01',
        links: {
            support: 'https://planetnode.net/help'
        },
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'Play Hosting',
        url: 'https://play.hosting',
        updated: '2026-10-28',
        links: {
            article: 'https://help.play.hosting/minecraft/crossplay',
            discord: 'https://discord.com/invite/PmXc62p4PN'
        },
        install: customInstallLocations.enable_bedrock_crossplay_option,
        config: { preconfigured: true, port: 19132 }
    },
    {
        name: 'Play Your Way',
        url: 'https://playyourway.com.au/',
        updated: '2026-11-29',
        links: {
            article: 'https://playyourway.com.au/help/how-to-let-bedrock-players-join-java',
            support: 'https://playyourway.com.au/contact',
            discord: 'https://discord.gg/cK3dPsNDYk'
        },
        install: customInstallLocations.crossplay_tab,
        config: { preconfigured: true, port: ports.fromHost },
        notices: {
            info: translate({
                id: 'providers.provider.play_your_way.info',
                message: "Crossplay needs a plan with at least 2 GB of memory."
            })
        },
        proxies_unsupported: true
    },
    {
        name: 'PUBCS',
        url: 'https://pubcs.com',
        updated: '2024-12-23',
        config: {
            udp: ports.askHost,
            confirmed: false,
            notes: [otherInstructions.dedicatedIp]
        }
    },
    {
        name: 'Pufferfish Host',
        url: 'https://pufferfish.host/',
        updated: '2026-10-16',
        links: {
            article: 'https://docs.pufferfish.host/plugins/how-to-allow-bedrock-and-java-crossplay/',
            discord: 'https://discord.gg/reZw4vQV9H'
        },
        install: infos.installed_by_default,
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'RackGenius',
        url: 'https://rackgenius.com/',
        updated: '2026-08-08',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Redline Hosting',
        url: 'https://redlinehosting.net/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Revivenode',
        url: 'https://revivenode.com/',
        updated: '2025-03-22',
        config: { udp: ports.assign, confirmed: false },
        notices: {
            warn: warnings.ovhFirewallMisconfiguration
        }
    },
    {
        name: 'ScalaCube',
        url: 'https://scalacube.com/',
        updated: '2024-12-23',
        config: {
            udp: ports.newPort,
            confirmed: false,
            notes: [javaAddressInstruction]
        }
    },
    {
        name: 'Server.pro',
        url: 'https://server.pro',
        updated: '2026-07-10',
        links: { support: 'https://server.pro/support', discord: 'https://server.pro/discord' },
        config: {
            udp: ports.assign,
            confirmed: false,
            notes: [
                translate({
                    id: 'providers.provider.server.pro.config.plans',
                    message: "Only PRO and VPS plans can open additional ports, in the Firewall tab. On other plans, contact the host for help."
                })
            ]
        }
    },
    {
        name: 'ServerPrism',
        url: 'https://serverprism.com/',
        updated: '2026-11-09',
        links: {
            article: 'https://serverprism.com/docs/minecraft/crossplay-getting-started',
            support: 'https://serverprism.com/contact',
            discord: 'https://serverprism.com/discord'
        },
        install: translate({
            id: 'providers.provider.server_prism.install',
            message: "Order a Minecraft Crossplay server, or switch your server to Minecraft Crossplay in the Change Runtime tab of the dashboard."
        }),
        config: { preconfigured: true, port: ports.fromHost },
        // Java addresses can be SRV-only subdomains, which Bedrock cannot use
        connect: translate({
            id: 'providers.provider.server_prism.connect',
            message: "Use the Server Address and Port shown under 'Bedrock / Console (crossplay)' in the Overview tab of your server in the dashboard."
        })
    },
    {
        name: 'Shockbyte',
        url: 'https://shockbyte.com/',
        updated: '2024-12-23',
        links: {
            article: 'https://shockbyte.com/help/knowledgebase/articles/how-to-set-up-crossplay-using-geysermc-on-your-minecraft-server'
        },
        config: { preconfigured: true, port: { obtain: translate({
            id: 'providers.provider.shockbyte.port.obtain',
            message: "You can find it in the `Ports & Network` tab of your control panel, or in your console when the server starts."
        }) } }
    },
    {
        name: 'SimpleGameHosting',
        url: 'https://simplegamehosting.com/',
        updated: '2026-07-09',
        links: { article: 'https://help.simplegamehosting.com/how-to-enable-crossplay-with-geyser-on-your-minecraft-server/' },
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'Skynode.pro',
        url: 'https://skynode.pro/',
        updated: '2025-03-22',
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'Sparked Host',
        url: 'https://sparkedhost.com',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'SRKHOST',
        url: 'https://www.srkhost.eu/',
        updated: '2025-03-22',
        install: translate({
            id: 'providers.provider.srkhost.enable',
            message: "Enable Geyser on the version changer page."
        }),
        config: { preconfigured: true, port: ports.fromHost, confirmed: false }
    },
    {
        name: 'STIPE',
        url: 'https://stipe.com.au/',
        updated: '2025-10-29',
        config: { udp: ports.newPort, confirmed: false },
        notices: { info: onlyServesRegion('Australia') }
    },
    {
        name: 'Survival Servers',
        url: 'https://www.survivalservers.com/',
        updated: '2026-11-06',
        links: {
            support: 'https://www.survivalservers.com/support/'
        },
        install: translate({
            id: 'providers.provider.survival_servers.install',
            message: "Open Quarry on your server's page in the control panel, go to the Access tab, switch Crossplay on, and restart the server."
        }),
        config: { preconfigured: true, port: ports.fromHost }
    },
    {
        name: 'SwiftServers',
        url: 'https://swiftservers.org/',
        updated: '2026-10-27',
        links: {
            article: 'https://docs.swiftservers.org/getting-started/join-your-server/',
            discord: 'https://swiftservers.org/discord'
        },
        install: infos.installed_by_default,
        // Geyser and Floodgate run on the network proxy; Bedrock players are sent to the server by the address they join with
        config: { preconfigured: true, port: 19132 },
        connect: translate({
            id: 'providers.provider.swiftservers.connect',
            message: "Connect directly via `[servername].swiftservers.org` on port `19132`, or connect via `play.swiftservers.org` and do `/join [servername]`."
        })
    },
    {
        name: 'The Minecraft Hosting',
        url: 'https://theminecrafthosting.com/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'TNAHosting',
        url: 'https://tnahosting.net/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'TrueTick',
        url: 'https://truetick.gg/',
        updated: '2026-10-31',
        links: {
            article: 'https://truetick.gg/help/connect-and-share#bedrock-crossplay'
        },
        install: customInstallLocations.settings_tab_bedrock_crossplay,
        config: { preconfigured: true, port: ports.fromHost },
        notices: {
            info: translate({
                id: 'providers.provider.truetick.info',
                message: "Bedrock crossplay is available on Paper and Purpur servers on the flat plan."
            })
        }
    },
    {
        name: 'UltraServers',
        url: 'https://ultraservers.com/',
        updated: '2026-07-10',
        links: {
            article: 'https://docs.ultraservers.com/minecraft/plugins-mods/crossplay-on-java-and-bedrock',
            support: 'https://ultraservers.com/contact',
            discord: 'https://discord.ultraservers.com/'
        },
        install: translate({
            id: 'providers.provider.ultraservers.install',
            message: "Select 'Paper + Geyser' in the Change version tab. On existing servers, install Geyser from the Plugins/Minecraft mods tab instead."
        }),
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'VemoxHost',
        url: 'https://vemoxhost.com/',
        updated: '2026-07-10',
        links: {
            article: 'https://vemoxhost.com/post/como-instalar-y-configurar-geysermc',
            discord: 'https://discord.com/invite/NWv4KyQDzg'
        },
        install: translate({
            id: 'providers.provider.vemox_hosting.install',
            message: "Open the panel options and select the option to enable GeyserMC."
        }),
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'VexyHost',
        url: 'https://vexyhost.com/',
        updated: '2024-12-23',
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'VoltHosting',
        url: 'https://www.volthosting.co.uk/',
        updated: '2025-10-29',
        links: { support: 'https://volthosting.co.uk/contact.html' },
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'Vultam',
        url: 'https://vultam.net/',
        updated: '2025-11-17',
        links: { support: 'https://clients.vultam.net/submitticket.php?step=2&deptid=1' },
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'Wasabi Hosting',
        url: 'https://wasabihosting.com',
        updated: '2025-10-29',
        install: customInstallLocations.plugin_list,
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'Wepwawet',
        url: "https://wepwawet.net/",
        updated: '2025-03-22',
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'WinterNode',
        url: 'https://winternode.com',
        updated: '2025-10-29',
        config: { udp: ports.askHost, confirmed: false }
    },
    {
        name: 'WiseHosting',
        url: 'https://wisehosting.com',
        updated: '2026-07-10',
        links: {
            article: 'https://wisehosting.com/help/how-to-install-geysermc-to-your-minecraft-server',
            support: 'https://wisehosting.com/billing/supporttickets.php',
            discord: 'https://discord.gg/9NSbNnTN3J'
        },
        install: translate({
            id: 'providers.provider.wisehosting.install',
            message: "Install the GeyserMC preset from the `Addons` tab in the Game Panel, then restart your server."
        }),
        config: { udp: ports.newPort, confirmed: false }
    },
    {
        name: 'WitherHosting',
        url: 'https://witherhosting.com/',
        updated: '2026-04-26',
        links: { article: 'https://my.witherhosting.com/kb/how-to-install-and-use-geysermc-java' },
        config: { udp: ports.assign, confirmed: false }
    },
    {
        name: 'ZapHosting',
        url: 'https://zap-hosting.com/en/',
        updated: '2026-07-10',
        links: { support: 'https://zap-hosting.com/en/customer/support/', discord: 'https://discord.gg/zaphosting' },
        install: customInstallLocations.plugin_list,
        config: { udp: ports.newPort, confirmed: false }
    }
]
