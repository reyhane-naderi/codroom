<?php
/** Explicit WP-CLI command: no term changes during activation. */
if (!defined('ABSPATH') || !defined('WP_CLI') || !WP_CLI) { exit; }
WP_CLI::add_command('codroom seed-categories', function ($args, $assoc) {
    WP_CLI::confirm('Create missing Codroom category pairs without changing existing terms? Use a backed-up staging installation.', $assoc);
    $manifest = json_decode(file_get_contents(__DIR__ . '/categories.json'), true);
    if (!is_array($manifest)) { WP_CLI::error('Invalid category manifest.'); }
    $create = function ($nodes, $lang, $parent = 0) use (&$create) {
        foreach ($nodes as $node) {
            $slug = sanitize_title($node['slug'] . '-' . $lang);
            $term = get_term_by('slug', $slug, 'category');
            if ($term) {
                // Refuse to appropriate an unrelated existing category.
                if (get_term_meta($term->term_id, '_codroom_lang', true) !== $lang
                    || get_term_meta($term->term_id, '_codroom_public_slug', true) !== $node['slug']
                    || (int) $term->parent !== $parent) {
                    WP_CLI::warning('Existing term not modified: ' . $slug);
                    continue;
                }
                $id = (int) $term->term_id;
            } else {
                // WordPress may reject identical names at the same level. Main
                // names are distinct; repeated child names use localized parents.
                $description = 'fa' === $lang
                    ? 'مطالب و آموزش‌های تخصصی در زمینهٔ ' . $node[$lang]
                    : 'Specialized articles and tutorials about ' . $node[$lang] . '.';
                $created = wp_insert_term($node[$lang], 'category', array(
                    'slug' => $slug, 'parent' => $parent, 'description' => $description,
                ));
                if (is_wp_error($created)) {
                    WP_CLI::warning($slug . ': ' . $created->get_error_message());
                    continue;
                }
                $id = (int) $created['term_id'];
                update_term_meta($id, '_codroom_lang', $lang);
                update_term_meta($id, '_codroom_public_slug', $node['slug']);
                WP_CLI::log('Created ' . $slug);
            }
            if (!empty($node['children'])) { $create($node['children'], $lang, $id); }
        }
    };
    foreach (codroom_languages() as $lang) { $create($manifest, $lang); }
    WP_CLI::success('Finished. Review warnings, hierarchy and descriptions in WordPress.');
});
