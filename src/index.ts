import {App} from "@slack/bolt";
import {config} from"dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event,say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome! <@${event.user}> has joined the channel! Feel free to look around!`)
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("funny slack bot works");
})();

app.message(/^(marco).*/, async ({ context, say }) => {
  const greeting = context.matches[0];

  await say(`polo`);
});

app.command('/gitlink', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`https://github.com/justsmons`);
});