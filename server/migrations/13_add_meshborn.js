console.log('=== LOADING MIGRATION 13_add_meshborn.js ===');

import { Migrations } from 'meteor/quave:migrations';
import { Products } from '/lib/collections/products';
import { Apps } from '/lib/collections/apps';
import { generateSlug } from '/lib/collections/apps';

Migrations.add({
  version: 13,
  name: 'Add Meshborn app to base product',
  up: async function() {
    console.log('=== RUNNING MIGRATION 13: Add Meshborn app ===');

    const existingApp = await Apps.findOneAsync({ spokeId: 'meshborn' });
    if (existingApp) {
      console.log('Meshborn app already exists, skipping migration');
      return;
    }

    const baseProduct = await Products.findOneAsync({ name: 'Base Monthly' });
    if (!baseProduct) {
      throw new Error('Migration 13 failed: Base Monthly product not found');
    }

    await Apps.insertAsync({
      name: 'Meshborn',
      slug: generateSlug('Meshborn'),
      description: '<p>Meshborn generates TalkingHead-ready 3D avatars from text prompts or images. Describe a character and get a rigged GLB file with 52 ARKit blend shapes, 15 Oculus visemes, and a Mixamo-compatible skeleton — ready for lip-sync and animation.</p>',
      productId: baseProduct._id,
      spokeId: 'meshborn',
      gitHubUrl: 'https://github.com/kokokino/meshborn',
      ageRating: 'E',
      isApproved: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: 'system'
    });

    console.log('✓ Created Meshborn app');
    console.log('✓ Migration 13 completed successfully');
  },
  down: async function() {
    console.log('Rolling back migration 13');

    await Apps.removeAsync({ spokeId: 'meshborn' });

    console.log('✓ Rollback of migration 13 completed');
  }
});
