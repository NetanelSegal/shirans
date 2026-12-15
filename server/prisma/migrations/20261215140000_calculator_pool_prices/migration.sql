-- Brings a stored cost calculator config (if one exists) in line with the
-- prices Shiran set on 2026-12-15, so a value saved earlier from the admin
-- screen does not keep overriding them.
--
-- Data only, no schema change. Safe to run when the table is empty (updates
-- nothing). Per-sqm carpentry, interior design and large-openings rates are new
-- keys: they are written here too, so the stored row is complete. The retired
-- flat keys are removed.

UPDATE "cost_calculator_config"
SET "config" = (
  ("config"::jsonb - 'carpentryAddons' - 'interiorDesignAddons')
  || jsonb_build_object(
    'carpentryPerSqm', jsonb_build_object('ready', 571, 'custom', 1000),
    'interiorDesignPerSqm', jsonb_build_object('none', 0, 'partial', 343, 'full', 686),
    'largeOpeningsPerSqm', 330,
    'componentAddons',
      (("config"::jsonb -> 'componentAddons') - 'large_openings')
      || jsonb_build_object('pool', 300000, 'luxury_pool', 500000)
  )
),
"updatedAt" = NOW();
