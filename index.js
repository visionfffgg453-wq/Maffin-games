const Discord = require("discord.js");
const client = new Discord.Client({
  intents: [Discord.GatewayIntentBits.Guilds]
});
client.once(Discord.Events.ClientReady, () => {
  console.log("Muffin Games is online!");
});
