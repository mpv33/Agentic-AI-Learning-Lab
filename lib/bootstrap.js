import dotenv from 'dotenv';
import path from 'node:path';
import { projectRoot } from './paths.js';

dotenv.config({ path: path.join(projectRoot, '.env') });