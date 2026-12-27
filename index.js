function main() {
  const args = process.argv;
  
  if (args.length < 3) {
    console.error("uso: node index.js <usuário>");
    process.exit(1);
  }

  const username = args[2];
  console.log(`Usuário: ${username}`);

}


main();