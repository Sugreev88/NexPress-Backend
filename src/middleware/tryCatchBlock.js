import chalk from "chalk";

//function to eliminate the try catch block and handle errors//
const debugTryCatch = (handler) => {
  return async () => {
    try {
      await handler();
    } catch (error) {
      const errorMessage = error.message;
      const printMessage = { msg: errorMessage };
      console.error(chalk.hex("#FFA500").bold(JSON.stringify(printMessage)));
    }
  };
};

export { debugTryCatch };
