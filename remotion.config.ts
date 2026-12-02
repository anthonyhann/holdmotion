import {Config} from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("angle");
// Chrome Headless Shell 158 on a GPU-less Linux runner reports
// GL_VENDOR = Disabled unless SwiftShader is explicitly allowed.
// The OpenGL backend stays angle.
Config.setChromiumFlags({
  "enable-unsafe-swiftshader": true,
});
