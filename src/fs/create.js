import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dirname = import.meta.dirname;

const create = async () => {
  // Write your code here

  const dirPath = './files';
  const nameFile = 'fresh.txt';
  const filePath = join(dirname, dirPath, nameFile);

  await mkdir(dirPath, { recursive: true });

  try {
    await writeFile(filePath, 'I am fresh and young', { encoding: 'utf8', flag: 'wx' } );
  } 
  catch {
    throw new Error('FS operation failed');
  };

};

await create();
