import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import Certificate from '../models/Certificate.js';
import Project from '../models/Project.js';
import { fallbackCertificates, fallbackProjects } from '../../client/src/data/fallbackData.js';

try {
  await connectDatabase();
  await Project.deleteMany({});
  await Certificate.deleteMany({});
  const [projectDocs, certificateDocs] = await Promise.all([
    Project.insertMany(fallbackProjects),
    Certificate.insertMany(fallbackCertificates),
  ]);
  console.info(`Seeded ${projectDocs.length} projects and ${certificateDocs.length} certificates.`);
} catch (error) {
  console.error('Portfolio seed failed:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
