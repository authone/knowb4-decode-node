class Logger {
  static LogError(msg) {
    Logger.TerminalPrintOnRed(`ERROR: ${msg}`);
  }

  static LogWarning(msg) {
    Logger.TerminalPrintOnYellow(`WARNING: ${msg}`);
  }

  static LogInfo(msg) {
    console.log("INFO:", msg);
  }

  static LogException(msg, ex) {
    Logger.LogError(`${msg}: ${ex}`);
  }

  static LogExceptionTrace(msg, ex) {
    Logger.LogError(msg);
    console.error("-".repeat(60));
    console.error(ex && ex.stack ? ex.stack : String(ex));
    console.error("-".repeat(60));
  }

  static TerminalPrintColor(msg, fgcolor, bgColor, bold = false) {
    const style = bold ? "1" : "0";
    const code = `${style};${fgcolor};${bgColor}`;
    console.log(`\x1b[${code}m ${msg} \x1b[0m`);
  }

  static TerminalPrintRed(msg) {
    Logger.TerminalPrintColor(msg, "31", "40");
  }

  static TerminalPrintGreen(msg) {
    Logger.TerminalPrintColor(msg, "32", "40");
  }

  static TerminalPrintYellow(msg) {
    Logger.TerminalPrintColor(msg, "33", "40");
  }

  static TerminalPrintBlue(msg) {
    Logger.TerminalPrintColor(msg, "34", "40");
  }

  static TerminalPrintOnRed(msg) {
    Logger.TerminalPrintColor(msg, "37", "41");
  }

  static TerminalPrintOnGreen(msg) {
    Logger.TerminalPrintColor(msg, "37", "42");
  }

  static TerminalPrintOnYellow(msg) {
    Logger.TerminalPrintColor(msg, "30", "43");
  }

  static TerminalPrintOnBlue(msg) {
    Logger.TerminalPrintColor(msg, "37", "44");
  }
}

module.exports = Logger;
