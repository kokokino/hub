console.log('=== LOADING MIGRATION 12_add_false_colors.js ===');

import { Migrations } from 'meteor/quave:migrations';
import { Products } from '/lib/collections/products';
import { Apps } from '/lib/collections/apps';
import { generateSlug } from '/lib/collections/apps';

Migrations.add({
  version: 12,
  name: 'Add False Colors app to base product',
  up: async function() {
    console.log('=== RUNNING MIGRATION 12: Add False Colors app ===');

    const existingApp = await Apps.findOneAsync({ spokeId: 'false_colors' });
    if (existingApp) {
      console.log('False Colors app already exists, skipping migration');
      return;
    }

    const baseProduct = await Products.findOneAsync({ name: 'Base Monthly' });
    if (!baseProduct) {
      throw new Error('Migration 12 failed: Base Monthly product not found');
    }

    await Apps.insertAsync({
      name: 'False Colors',
      slug: generateSlug('False Colors'),
      description: '<p>False Colors is a cooperative social deduction game where 4-6 players work together to survive escalating threats. One among them may be a traitor secretly sabotaging the mission from within. Every round, each player must take a harmful action before their helpful one, giving the traitor perfect cover to hide in plain sight.</p>',
      productId: baseProduct._id,
      spokeId: 'false_colors',
      gitHubUrl: 'https://github.com/kokokino/false-colors',
      ageRating: 'E',
      isApproved: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: 'system'
    });

    console.log('✓ Created False Colors app');
    console.log('✓ Migration 12 completed successfully');
  },
  down: async function() {
    console.log('Rolling back migration 12');

    await Apps.removeAsync({ spokeId: 'false_colors' });

    console.log('✓ Rollback of migration 12 completed');
  }
});
