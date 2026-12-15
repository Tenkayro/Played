const wrapper = process.platform === "win32"
  ? ["cmd.exe", "/d", "/c", "gradlew.bat"]
  : ["sh", "./gradlew"];

const gradle = Bun.spawn([...wrapper, ...process.argv.slice(2)], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
});

process.exitCode = await gradle.exited;
