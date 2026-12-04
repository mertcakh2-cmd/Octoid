export const logger = {
  info(message: string) {
    console.log(`\x1b[36m[CMS]\x1b[0m ${message}`);
  },

  success(message: string) {
    console.log(`\x1b[32m[✓]\x1b[0m ${message}`);
  },

  error(message: string) {
    console.log(`\x1b[31m[ERROR]\x1b[0m ${message}`);
  },

  warning(message: string) {
    console.log(`\x1b[33m[!]\x1b[0m ${message}`);
  },

  title() {
    console.log(`
   ██████╗███╗   ███╗███████╗
  ██╔════╝████╗ ████║██╔════╝
  ██║     ██╔████╔██║███████╗
  ██║     ██║╚██╔╝██║╚════██║
  ╚██████╗██║ ╚═╝ ██║███████║
   ╚═════╝╚═╝     ╚═╝╚══════╝

       REPOSITORY DECORATOR
`);
  }
};
