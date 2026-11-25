The official Newhome Studios bot!  

# Guide to updating the bot:  
If creating a new command, add a new .js script to /api/commands, using `_template.js` as the base.  
Import the action function in app.js and call it in the command name switch statement.  
Import the command struct in `command.js` and add it to the commands array.  

Actions should usually use the `ChannelMessageWithSource` type (send normal message) and `IsComponentsV2` flag (component-based).  
Any message components should use custom ids with syntax `command name|id`, so that upon the `MessageComponent` interaction, the command name can be retrieved.  
The [request body](https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-object-application-command-data-structure) of commands, making [commands](https://docs.discord.com/developers/interactions/application-commands#application-command-object-application-command-types) and using [components](https://docs.discord.com/developers/components/reference) can be found here linked to discord's documentation.  

After updating commands, run `npm run commands`. To update the bot's responses to commands, push to master and and allow the vercel hoster to deploy to the [bot link](https://newhome-studios-bot.vercel.app).  