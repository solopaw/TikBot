import { Client, IPrimaryEndpoint } from "discord.js";
import { readdirSync } from "fs";
import { join } from "path";
import { getBasePath } from "../util";

export function setupPrimaryEndpoints(client: Client<true>) {
  const foldersPath = getBasePath("endpoints");
  const endpointFiles = readdirSync(foldersPath).filter((file) => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      return true;
    }
    return false;
  });

  for (const file of endpointFiles) {
    const filePath = join(foldersPath, file);
    const endpoint: IPrimaryEndpoint = require(filePath);

    if ("data" in endpoint && "execute" in endpoint) {
      client.primaryEndpoint.set(endpoint.data.name, endpoint);
    } else {
      console.log(
        `[WARNING] The endpoint at ${filePath} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
