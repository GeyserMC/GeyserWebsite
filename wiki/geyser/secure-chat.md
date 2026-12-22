---
title: Geyser and Secure Chat
description: >-
  Information about disabling secure chat to allow Bedrock players to chat on
  Java servers.
crowdin_page_id: 09dff783-e1b8-4217-a706-cbf08cd699fd
---

In the 1.19 Java Edition updates, a mechanism for reporting player chat messages to Mojang was implemented. 
Bedrock Edition does not support this reporting mechanism.
If your server or proxy settings require that every player joining supports this mechanism (which may be enabled by default), 
Bedrock players will be unable to chat.

Server administrators can disable this setting, but please note that Java players can join with certain mods that make their messages unreportable.

For a technical explanation of Java's chat signing system, see this [article](https://gist.github.com/kennytv/ed783dd244ca0321bbd882c347892874).

# Disabling

*Vanilla, Spigot/Paper/forks, Fabric, NeoForge*

Set `enforce-secure-profile: false` in [server.properties](https://minecraft.fandom.com/wiki/Server.properties)

*BungeeCord and forks*

Set `enforce_secure_profile: false` in [config.yml](https://www.spigotmc.org/wiki/bungeecord-configuration-guide/)

*Velocity*

Set `force-key-authentication = false` in [velocity.toml](https://github.com/PaperMC/Velocity/blob/dev/3.0.0/proxy/src/main/resources/default-velocity.toml#L19)

# Some Java players still can't see Bedrock chat

Since Java Edition 26.2, players whose Xbox chat setting is "Friends Only" [only see chat messages from their friends](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-2). 
Messages from Bedrock players who are not on that list are hidden, even with secure chat disabled. They still appear in the server console, and the affected player sees "You can only see friends' chat" when opening chat.

Servers can't change this setting. The affected player, or the parent who manages their account, can open `Options > Online... > Xbox Settings...`, which opens Microsoft's privacy page in a browser, and choose who can communicate with them. 
They then need to restart the game; rejoining the server is not enough.

Allowing everyone applies to the whole Microsoft account, including other servers and games. For a child's account, that is the parent's decision.
