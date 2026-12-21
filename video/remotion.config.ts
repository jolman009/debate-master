import { Config } from "@remotion/cli/config";

// PNG frames keep UI text and thin borders sharp. H.264 plays everywhere.
Config.setVideoImageFormat("png");
Config.setCodec("h264");
Config.setCrf(18);
Config.setOverwriteOutput(true);
