<?php
/** Run ONLY through authenticated WP-CLI. Never overwrite or publish an existing post. */
if (!defined('WP_CLI') || !WP_CLI || !defined('ABSPATH')) { exit; }
if (!function_exists('codroom_languages')) { WP_CLI::error('Activate Codroom Core first.'); }
$file = isset($args[0]) ? $args[0] : '';
if (!$file || !is_readable($file)) { WP_CLI::error('Pass an accessible wordpress-drafts.json file.'); }
$rows = json_decode(file_get_contents($file), true);
if (!is_array($rows) || count($rows) < 60) { WP_CLI::error('Expected at least 60 localized draft records.'); }
// Refuse incomplete metadata before the first database write.
foreach ($rows as $row) {
    if (($row['status'] ?? '') !== 'draft' || !in_array($row['locale'] ?? '', array('fa','en'), true) || empty($row['title']) || empty($row['html'])) { WP_CLI::error('Invalid draft record.'); }
    $term = get_term_by('slug', $row['category'], 'category');
    if (!$term || get_term_meta($term->term_id, '_codroom_lang', true) !== $row['locale']) { WP_CLI::error('Missing verified category: ' . $row['category']); }
}
$created = 0;
foreach ($rows as $row) {
    $existing = get_posts(array('post_type'=>'post','post_status'=>array('draft','publish','pending','future','private','trash'),'name'=>$row['slug'],'numberposts'=>1));
    if ($existing) { WP_CLI::warning('Skipped existing slug: ' . $row['slug']); continue; }
    $term = get_term_by('slug', $row['category'], 'category');
    $post_id = wp_insert_post(wp_slash(array('post_type'=>'post','post_status'=>'draft','post_name'=>sanitize_title($row['slug']),'post_title'=>sanitize_text_field($row['title']),'post_excerpt'=>sanitize_text_field($row['description']),'post_content'=>wp_kses_post($row['html']),'post_category'=>array((int)$term->term_id))), true);
    if (is_wp_error($post_id)) { WP_CLI::warning($post_id->get_error_message()); continue; }
    update_post_meta($post_id,'_codroom_lang',$row['locale']);
    update_post_meta($post_id,'_codroom_translation_slug',sanitize_title($row['translation_slug']));
    update_post_meta($post_id,'_codroom_meta_description',sanitize_text_field($row['description']));
    update_post_meta($post_id,'_codroom_related_topics',array_map('sanitize_title',$row['related'] ?? array()));
    $created++;
    WP_CLI::log('Created draft #' . $post_id . ': ' . $row['slug']);
}
WP_CLI::success('Created ' . $created . ' drafts; no articles published. Review every source, example, image and translation before publishing.');
