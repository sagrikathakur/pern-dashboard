import { inngest } from "./index.js";
import prisma from "../config/prisma.js";

export const syncUser = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event, step }) => {
    const { id, first_name, last_name, email_addresses, image_url } = event.data;
    const email = email_addresses[0].email_address;
    const name = `${first_name} ${last_name}`;

    await step.run("sync-user-to-db", async () => {
      return await prisma.user.upsert({
        where: { id },
        update: { name, email, image: image_url },
        create: { id, name, email, image: image_url },
      });
    });
  }
);
