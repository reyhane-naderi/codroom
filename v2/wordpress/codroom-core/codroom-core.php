<?php
/**
 * Plugin Name: Codroom Core
 * Description: WordPress editorial backend for Codroom's bilingual Next.js site. 
 * Version: 0.1.0
 * Requires PHP: 7.4
 * Requires at least: 6.4
 * Author: Codroom
 * License: GPL-2.0-or-later
 */

if (!defined('ABSPATH')) { exit; }

define('CODROOM_OPTION', 'codroom_site_settings');

/**
 * Podcasts are editorial entries with the same taxonomy as articles.
 * No episode, user, article, price or term is created on activation.
 */
add_action('init', function () {
    register_post_type('codroom_podcast', array(
        'labels' => array('name' => 'Codroom Podcasts', 'singular_name' => 'Podcast episode'),
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-microphone',
        'supports' => array('title', 'editor', 'excerpt', 'thumbnail', 'revisions'),
        'taxonomies' => array('category', 'post_tag'),
        'has_archive' => true,
        'rewrite' => array('slug' => 'codroom-podcast'),
    ));
});

/** Only explicitly classified entries are exposed to the bilingual frontend. */
function codroom_languages() { return array('fa', 'en'); }
function codroom_clean_lang($value) {
    return in_array($value, codroom_languages(), true) ? $value : '';
}

function codroom_meta_fields() {
    return array(
        'lang' => array('label' => 'Language', 'sanitize' => 'codroom_clean_lang', 'type' => 'string'),
        'translation_slug' => array('label' => 'Published counterpart slug', 'sanitize' => 'sanitize_title', 'type' => 'string'),
        'meta_description' => array('label' => 'Meta description', 'sanitize' => 'sanitize_text_field', 'type' => 'string'),
        'featured' => array('label' => 'Featured', 'sanitize' => 'rest_sanitize_boolean', 'type' => 'boolean'),
        'recommended' => array('label' => 'Recommended', 'sanitize' => 'rest_sanitize_boolean', 'type' => 'boolean'),
        'audio_id' => array('label' => 'MP3 attachment ID', 'sanitize' => 'absint', 'type' => 'integer', 'podcast' => true),
        'duration' => array('label' => 'Duration in seconds', 'sanitize' => 'absint', 'type' => 'integer', 'podcast' => true),
        'transcript' => array('label' => 'Transcript', 'sanitize' => 'wp_kses_post', 'type' => 'string', 'podcast' => true),
    );
}

/** REST meta is intentionally not exposed: public serializers allowlist fields. */
add_action('init', function () {
    foreach (array('post', 'codroom_podcast') as $type) {
        foreach (codroom_meta_fields() as $key => $field) {
            if (!empty($field['podcast']) && 'codroom_podcast' !== $type) { continue; }
            register_post_meta($type, '_codroom_' . $key, array(
                'type' => $field['type'], 'single' => true, 'show_in_rest' => false,
                'sanitize_callback' => $field['sanitize'],
                'auth_callback' => function ($allowed, $meta_key, $post_id) {
                    return current_user_can('edit_post', $post_id);
                },
            ));
        }
    }
});

add_action('add_meta_boxes', function () {
    foreach (array('post', 'codroom_podcast') as $type) {
        add_meta_box('codroom_editorial', 'Codroom editorial data', 'codroom_editorial_box', $type, 'normal', 'default');
    }
});

function codroom_editorial_box($post) {
    wp_nonce_field('codroom_edit_post', 'codroom_editorial_nonce');
    echo '<p>Choose the language. Add the separate translated post slug only when a translation exists. Drafts are excluded from Codroom public data.</p>';
    foreach (codroom_meta_fields() as $key => $field) {
        if (!empty($field['podcast']) && 'codroom_podcast' !== $post->post_type) { continue; }
        $v = get_post_meta($post->ID, '_codroom_' . $key, true);
        $name = 'codroom_meta[' . $key . ']';
        echo '<p><label><strong>' . esc_html($field['label']) . '</strong><br>';
        if ('lang' === $key) {
            echo '<select name="' . esc_attr($name) . '"><option value="">Not classified</option>';
            foreach (codroom_languages() as $lang) {
                echo '<option value="' . esc_attr($lang) . '" ' . selected($v, $lang, false) . '>' . esc_html($lang) . '</option>';
            }
            echo '</select>';
        } elseif ('boolean' === $field['type']) {
            echo '<input type="hidden" name="' . esc_attr($name) . '" value="0"><input type="checkbox" name="' . esc_attr($name) . '" value="1" ' . checked((bool) $v, true, false) . '>';
        } elseif ('transcript' === $key || 'meta_description' === $key) {
            echo '<textarea class="widefat" rows="' . ('transcript' === $key ? '8' : '2') . '" name="' . esc_attr($name) . '">' . esc_textarea($v) . '</textarea>';
        } elseif ('integer' === $field['type']) {
            echo '<input type="number" min="0" name="' . esc_attr($name) . '" value="' . esc_attr($v) . '"' . ('audio_id' === $key ? ' id="codroom_audio_id"' : '') . '>';
            if ('audio_id' === $key) { echo ' <button type="button" class="button" id="codroom_media_pick">Select MP3 from Media Library</button>'; }
        } else {
            echo '<input type="text" class="widefat" name="' . esc_attr($name) . '" value="' . esc_attr($v) . '">';
        }
        echo '</label></p>';
    }
}

add_action('admin_enqueue_scripts', function ($hook) {
    if (!in_array($hook, array('post-new.php', 'post.php'), true)) { return; }
    $screen = get_current_screen();
    if (!$screen || 'codroom_podcast' !== $screen->post_type) { return; }
    wp_enqueue_media();
    wp_enqueue_script('codroom-podcast-admin', plugin_dir_url(__FILE__) . 'podcast-admin.js', array('jquery'), '0.1.0', true);
});

/** No arbitrary MP3 fetch: only existing MP3 Media Library uploads. */
function codroom_audio($id) {
    $id = absint($id);
    if (!$id || 'attachment' !== get_post_type($id) || !in_array(get_post_mime_type($id), array('audio/mpeg', 'audio/mp3'), true)) {
        return array('url' => '', 'bytes' => 0);
    }
    $url = wp_get_attachment_url($id);
    $file = get_attached_file($id);
    return array(
        'url' => $url ? esc_url_raw($url, array('http','https')) : '',
        'bytes' => ($file && is_file($file) && is_readable($file)) ? (int) filesize($file) : 0,
    );
}

add_action('save_post', function ($id, $post) {
    if (!in_array($post->post_type, array('post', 'codroom_podcast'), true)
        || wp_is_post_revision($id) || wp_is_post_autosave($id)
        || !current_user_can('edit_post', $id)
        || empty($_POST['codroom_editorial_nonce'])
        || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['codroom_editorial_nonce'])), 'codroom_edit_post')
        || !isset($_POST['codroom_meta']) || !is_array($_POST['codroom_meta'])) { return; }
    $values = wp_unslash($_POST['codroom_meta']);
    foreach (codroom_meta_fields() as $key => $field) {
        if ((!empty($field['podcast']) && 'codroom_podcast' !== $post->post_type) || !array_key_exists($key, $values) || !is_scalar($values[$key])) { continue; }
        $value = call_user_func($field['sanitize'], $values[$key]);
        if ('audio_id' === $key && !codroom_audio($value)['url']) { $value = 0; }
        update_post_meta($id, '_codroom_' . $key, $value);
    }
}, 10, 2);

/* Terms use WordPress native parent/child hierarchy; the public slug can be stable across languages. */
function codroom_category_fields($term = null) {
    $id = $term ? $term->term_id : 0;
    $lang = $id ? get_term_meta($id, '_codroom_lang', true) : '';
    $slug = $id ? get_term_meta($id, '_codroom_public_slug', true) : '';
    wp_nonce_field('codroom_edit_term', 'codroom_term_nonce');
    $controls = array(
        'Language' => '<select name="codroom_term_lang"><option value="">Not classified</option>'
            . '<option value="fa" ' . selected($lang, 'fa', false) . '>fa</option>'
            . '<option value="en" ' . selected($lang, 'en', false) . '>en</option></select>',
        'Codroom URL slug' => '<input type="text" name="codroom_term_slug" value="' . esc_attr($slug) . '" placeholder="networking">'
            . '<p class="description">Optional stable slug, shared between fa/en terms. Use a uniquely named slug inside each language.</p>',
    );
    foreach ($controls as $label => $control) {
        if ($id) {
            echo '<tr class="form-field"><th scope="row">' . esc_html($label) . '</th><td>' . $control . '</td></tr>';
        } else {
            echo '<div class="form-field"><label>' . esc_html($label) . '</label>' . $control . '</div>';
        }
    }
}
add_action('category_add_form_fields', function () { codroom_category_fields(); });
add_action('category_edit_form_fields', 'codroom_category_fields');
function codroom_save_term($id) {
    if (!current_user_can('manage_categories') || empty($_POST['codroom_term_nonce'])
        || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['codroom_term_nonce'])), 'codroom_edit_term')) { return; }
    if (isset($_POST['codroom_term_lang']) && is_string($_POST['codroom_term_lang'])) {
        update_term_meta($id, '_codroom_lang', codroom_clean_lang(wp_unslash($_POST['codroom_term_lang'])));
    }
    if (isset($_POST['codroom_term_slug']) && is_string($_POST['codroom_term_slug'])) {
        update_term_meta($id, '_codroom_public_slug', sanitize_title(wp_unslash($_POST['codroom_term_slug'])));
    }
}
add_action('created_category', 'codroom_save_term');
add_action('edited_category', 'codroom_save_term');

/* Editable localized configuration; blank options are safe and never produce fake contact details. */
function codroom_site_fields() {
    return array(
        'title' => 'Site title', 'description' => 'Site description',
        'hero_title' => 'Home headline', 'hero_description' => 'Home introduction', 'hero_image' => 'Home editorial image URL', 'hero_image_alt' => 'Home editorial image alt text',
        'about' => 'About Reyhaneh (HTML permitted)', 'profile_image' => 'Profile image URL',
        'resume_url' => 'Resume URL', 'projects' => 'Projects (HTML permitted)',
        'certificates' => 'Certificates (HTML permitted)', 'contact_email' => 'Contact email',
        'newsletter_url' => 'Newsletter provider subscription page URL', 'social_links' => 'Social links (one URL per line)',
        'podcast_title' => 'Podcast title', 'podcast_description' => 'Podcast description',
        'frontend_url' => 'Public frontend base URL (https://codroom.com)',
        'podcast_category' => 'Podcast platform category (e.g. Technology)',
        'podcast_explicit' => 'Explicit content rating (yes/no; leave blank pending review)',
        'podcast_image' => 'Podcast cover image URL', 'podcast_owner_email' => 'Podcast owner email (optional, public in RSS)',
        'footer_text' => 'Footer text', 'section_labels' => 'Section labels (JSON object)',
        'tool_content' => 'Tool introductory content (JSON object)',
        'page_content' => 'Localized page body overrides (JSON object)',
    );
}

function codroom_json_object($text) {
    if (!is_string($text)) { return array(); }
    $value = json_decode($text, true);
    if (!is_array($value)) { return array(); }
    $clean = array();
    foreach ($value as $key => $v) {
        if (is_string($key) && is_string($v)) { $clean[sanitize_key($key)] = wp_kses_post($v); }
    }
    return $clean;
}
function codroom_sanitize_settings($input) {
    if (!is_array($input)) { return array(); }
    $out = array('checkout_enabled' => !empty($input['checkout_enabled']));
    foreach (codroom_languages() as $lang) {
        $raw = isset($input[$lang]) && is_array($input[$lang]) ? $input[$lang] : array();
        foreach (codroom_site_fields() as $key => $label) {
            $value = isset($raw[$key]) && is_string($raw[$key]) ? $raw[$key] : '';
            switch ($key) {
                case 'about': case 'projects': case 'certificates': $out[$lang][$key] = wp_kses_post($value); break;
                case 'contact_email': case 'podcast_owner_email': $out[$lang][$key] = sanitize_email($value); break;
                case 'hero_image': case 'profile_image': case 'resume_url': case 'newsletter_url': case 'podcast_image': case 'frontend_url':
                    $out[$lang][$key] = esc_url_raw($value, array('https')); break;
                case 'social_links':
                    $out[$lang][$key] = array_values(array_filter(array_map(function ($u) {
                        return esc_url_raw(trim($u), array('https'));
                    }, explode("\n", $value)))); break;
                case 'section_labels': case 'tool_content': case 'page_content':
                    $out[$lang][$key] = codroom_json_object($value); break;
                default: $out[$lang][$key] = sanitize_textarea_field($value);
            }
        }
    }
    return $out;
}
add_action('admin_init', function () {
    register_setting('codroom_options', CODROOM_OPTION, array(
        'type' => 'array', 'sanitize_callback' => 'codroom_sanitize_settings', 'show_in_rest' => false,
    ));
});
add_action('admin_menu', function () {
    add_options_page('Codroom settings', 'Codroom', 'manage_options', 'codroom', 'codroom_settings_page');
});
function codroom_settings_page() {
    if (!current_user_can('manage_options')) { return; }
    $options = get_option(CODROOM_OPTION, array());
    echo '<div class="wrap"><h1>Codroom settings</h1><p>Set only verified content. Public checkout is off by default. Configure a real HTTPS newsletter provider; Codroom does not collect email addresses itself.</p><form method="post" action="options.php">';
    settings_fields('codroom_options');
    foreach (codroom_languages() as $lang) {
        echo '<h2>' . esc_html(strtoupper($lang)) . '</h2><table class="form-table">';
        foreach (codroom_site_fields() as $key => $label) {
            $value = $options[$lang][$key] ?? '';
            if (is_array($value)) {
                $value = 'social_links' === $key ? implode("\n", $value) : wp_json_encode($value, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
            }
            $name = CODROOM_OPTION . '[' . $lang . '][' . $key . ']';
            echo '<tr><th><label for="' . esc_attr($lang . '_' . $key) . '">' . esc_html($label) . '</label></th><td><textarea class="large-text" rows="3" id="'
                . esc_attr($lang . '_' . $key) . '" name="' . esc_attr($name) . '" dir="auto">' . esc_textarea($value) . '</textarea></td></tr>';
        }
        echo '</table>';
    }
    echo '<p><label><input type="checkbox" name="' . esc_attr(CODROOM_OPTION . '[checkout_enabled]') . '" value="1" '
        . checked(!empty($options['checkout_enabled']), true, false)
        . '>Enable public checkout only after product, payment, download and security checks</label></p>';
    submit_button();
    echo '</form></div>';
}

/**
 * Queries used by the public API are strictly read-only. Protected, private,
 * draft, future and unclassified content is excluded.
 */
function codroom_query_args($lang, $type = 'post') {
    return array(
        'post_type' => $type, 'post_status' => 'publish', 'has_password' => false,
        'ignore_sticky_posts' => true, 'orderby' => 'date', 'order' => 'DESC',
        'meta_query' => array(array('key' => '_codroom_lang', 'value' => $lang)),
    );
}
function codroom_image($id) {
    $id = absint($id);
    return array(
        'url' => $id ? (wp_get_attachment_image_url($id, 'large') ?: '') : '',
        'alt' => $id ? sanitize_text_field(get_post_meta($id, '_wp_attachment_image_alt', true)) : '',
    );
}
function codroom_public_slug($term) {
    return get_term_meta($term->term_id, '_codroom_public_slug', true) ?: $term->slug;
}
function codroom_translation($post, $lang) {
    $slug = get_post_meta($post->ID, '_codroom_translation_slug', true);
    if (!$slug) { return ''; }
    $target = get_posts(array_merge(codroom_query_args('fa' === $lang ? 'en' : 'fa', $post->post_type), array(
        'name' => $slug, 'numberposts' => 1,
    )));
    // No hreflang link to an unpublished or merely proposed translation.
    if (!$target) { return ''; }
    if ('codroom_podcast' === $post->post_type && !codroom_audio(get_post_meta($target[0]->ID, '_codroom_audio_id', true))['url']) { return ''; }
    return $target[0]->post_name;
}
function codroom_render_body($post) {
    // Gutenberg blocks render normally; the result is still sanitized.
    // Avoid executing arbitrary shortcodes from public REST queries.
    return wp_kses_post(wpautop(do_blocks(strip_shortcodes($post->post_content))));
}
function codroom_serialize($post, $lang, $full = true) {
    if ('publish' !== $post->post_status || !empty($post->post_password) || get_post_meta($post->ID, '_codroom_lang', true) !== $lang) { return null; }
    $excerpt = $post->post_excerpt ?: wp_trim_words(wp_strip_all_tags(strip_shortcodes($post->post_content)), 40);
    $category_ids = array();
    foreach (wp_get_post_categories($post->ID, array('fields' => 'all')) as $term) {
        if (get_term_meta($term->term_id, '_codroom_lang', true) === $lang) { $category_ids[] = (int) $term->term_id; }
    }
    $result = array(
        'id' => (int) $post->ID, 'slug' => $post->post_name,
        'title' => wp_strip_all_tags(get_the_title($post)),
        'excerpt' => wp_strip_all_tags($excerpt),
        'content' => $full ? codroom_render_body($post) : '',
        'date' => get_post_time('c', false, $post), 'modified' => get_post_modified_time('c', false, $post),
        'category_ids' => $category_ids, 'image' => codroom_image(get_post_thumbnail_id($post)),
        'lang' => $lang, 'translation_slug' => codroom_translation($post, $lang),
        'meta_description' => get_post_meta($post->ID, '_codroom_meta_description', true) ?: wp_trim_words(wp_strip_all_tags($excerpt), 25),
        'featured' => (bool) get_post_meta($post->ID, '_codroom_featured', true),
        'recommended' => (bool) get_post_meta($post->ID, '_codroom_recommended', true),
        'tags' => wp_get_post_tags($post->ID, array('fields' => 'names')),
    );
    if ('codroom_podcast' === $post->post_type) {
        $audio = codroom_audio(get_post_meta($post->ID, '_codroom_audio_id', true));
        if (!$audio['url']) { return null; } // Incomplete episodes never become synthetic entries.
        $result['audio_url'] = $audio['url'];
        $result['audio_bytes'] = $audio['bytes'];
        $result['duration'] = (int) get_post_meta($post->ID, '_codroom_duration', true);
        $result['transcript'] = wp_kses_post(get_post_meta($post->ID, '_codroom_transcript', true));
    }
    return $result;
}
function codroom_public_categories($lang) {
    $terms = get_terms(array(
        'taxonomy' => 'category', 'hide_empty' => false,
        'meta_query' => array(array('key' => '_codroom_lang', 'value' => $lang)),
    ));
    if (is_wp_error($terms) || !$terms) { return array(); }
    $by_id = array();
    $counts = array();
    foreach ($terms as $term) {
        $by_id[$term->term_id] = $term;
        $counts[$term->term_id] = 0;
    }
    // Count each publicly visible entry once in its assigned category and
    // classified ancestors. Work in chunks to bound PHP memory usage.
    for ($page = 1; ; $page++) {
        $query = new WP_Query(array_merge(codroom_query_args($lang, array('post', 'codroom_podcast')), array(
            'posts_per_page' => 200, 'paged' => $page, 'no_found_rows' => true,
            'update_post_term_cache' => true, 'update_post_meta_cache' => true,
        )));
        foreach ($query->posts as $post) {
            if ('codroom_podcast' === $post->post_type && !codroom_audio(get_post_meta($post->ID, '_codroom_audio_id', true))['url']) { continue; }
            $seen = array();
            foreach (wp_get_post_categories($post->ID) as $id) {
                while (isset($by_id[$id]) && !isset($seen[$id])) {
                    $seen[$id] = true;
                    $counts[$id]++;
                    $id = $by_id[$id]->parent;
                }
            }
        }
        if (count($query->posts) < 200) { break; }
    }
    $data = array();
    foreach ($terms as $term) {
        if (!$counts[$term->term_id]) { continue; }
        $data[] = array(
            'id' => (int) $term->term_id, 'slug' => codroom_public_slug($term), 'name' => $term->name,
            'description' => wp_strip_all_tags($term->description), 'parent' => (int) $term->parent,
            'count' => (int) $counts[$term->term_id],
        );
    }
    return $data;
}
function codroom_get_site($lang) {
    $settings = get_option(CODROOM_OPTION, array());
    $site = array_fill_keys(array_keys(codroom_site_fields()), '');
    $site['title'] = 'Codroom';
    $site['social_links'] = array();
    $site['section_labels'] = (object) array();
    $site['tool_content'] = (object) array();
    $site['page_content'] = (object) array();
    foreach (array_keys($site) as $key) {
        if (!empty($settings[$lang][$key])) { $site[$key] = $settings[$lang][$key]; }
    }
    // Owner email belongs in RSS only, and is omitted from this API.
    unset($site['podcast_owner_email']);
    return $site;
}
function codroom_checkout_enabled() {
    return !empty(get_option(CODROOM_OPTION, array())['checkout_enabled']);
}
function codroom_get_shop() {
    if (!function_exists('wc_get_page_permalink')) {
        return array('url' => '', 'account_url' => '', 'cart_url' => '', 'checkout_url' => '', 'downloads_url' => '', 'orders_url' => '', 'checkout_enabled' => false);
    }
    $account = wc_get_page_permalink('myaccount');
    return array(
        'url' => wc_get_page_permalink('shop'), 'account_url' => $account,
        'cart_url' => wc_get_page_permalink('cart'),
        'checkout_url' => codroom_checkout_enabled() ? wc_get_page_permalink('checkout') : '',
        'downloads_url' => wc_get_endpoint_url('downloads', '', $account),
        'orders_url' => wc_get_endpoint_url('orders', '', $account),
        'checkout_enabled' => codroom_checkout_enabled(),
    );
}
function codroom_products() {
    if (!function_exists('wc_get_products')) { return array(); }
    $items = wc_get_products(array('status' => 'publish', 'visibility' => 'visible', 'limit' => 50));
    $result = array();
    foreach ($items as $item) {
        if ('publish' !== $item->get_status() || 'hidden' === $item->get_catalog_visibility()
            || (string) get_post_field('post_password', $item->get_id()) !== '') { continue; }
        $result[] = array(
            'id' => $item->get_id(), 'slug' => $item->get_slug(),
            'title' => $item->get_name(), 'description' => wp_kses_post($item->get_short_description()),
            'price' => $item->get_price() === '' ? null : $item->get_price(),
            'currency' => get_woocommerce_currency(),
            'image' => codroom_image($item->get_image_id()),
            'url' => get_permalink($item->get_id()), 'downloadable' => $item->is_downloadable(),
        );
    }
    return $result;
}

/**
 * Fail closed for WooCommerce public purchasing until explicitly enabled.
 * Existing catalogue, orders, customer accounts and download authorizations
 * are not deleted or changed. Test custom gateways/checkout plugins on staging.
 */
function codroom_gate_purchases($purchasable) { return codroom_checkout_enabled() ? $purchasable : false; }
add_filter('woocommerce_is_purchasable', 'codroom_gate_purchases', 99);
add_filter('woocommerce_variation_is_purchasable', 'codroom_gate_purchases', 99);
// Also block normal frontend payment forms, including pending-order payment links.
add_filter('woocommerce_available_payment_gateways', function ($gateways) {
    if (codroom_checkout_enabled() || (is_admin() && !wp_doing_ajax())) { return $gateways; }
    return array();
}, 99);
add_filter('woocommerce_add_to_cart_validation', function ($passed) {
    if (codroom_checkout_enabled()) { return $passed; }
    wc_add_notice('Online checkout is not yet available.', 'error');
    return false;
}, 99);
add_action('woocommerce_after_checkout_validation', function ($data, $errors) {
    if (!codroom_checkout_enabled()) { $errors->add('codroom_checkout_disabled', 'Online checkout is not yet available.'); }
}, 99, 2);
add_filter('rest_pre_dispatch', function ($result, $server, $request) {
    if (!codroom_checkout_enabled() && !in_array($request->get_method(), array('GET', 'HEAD', 'OPTIONS'), true)
        && preg_match('#^/wc/store/v[0-9]+/(checkout|cart/add-item)(?:/|$)#', $request->get_route())) {
        return new WP_Error('codroom_checkout_disabled', 'Online checkout is not yet available.', array('status' => 403));
    }
    return $result;
}, 99, 3);

function codroom_feed_url($lang) { return add_query_arg('codroom_podcast_feed', $lang, home_url('/')); }
function codroom_api_collection(WP_REST_Request $request) {
    $lang = $request['lang'];
    $page = max(1, (int) $request['page']);
    $limit = max(1, min(50, (int) $request['limit']));
    $result = array(
        'site' => codroom_get_site($lang), 'categories' => codroom_public_categories($lang),
        'posts' => array(), 'podcasts' => array(), 'shop' => codroom_get_shop(),
        'products' => codroom_products(), 'feed_url' => codroom_feed_url($lang),
    );
    foreach (array('post' => 'posts', 'codroom_podcast' => 'podcasts') as $type => $key) {
        $args = array_merge(codroom_query_args($lang, $type), array(
            'paged' => $page, 'posts_per_page' => $limit,
            's' => sanitize_text_field((string) $request['search']),
        ));
        if ($request['category']) { $args['cat'] = absint($request['category']); }
        $query = new WP_Query($args);
        $result[$key . '_total'] = (int) $query->found_posts;
        $result[$key . '_pages'] = (int) $query->max_num_pages;
        foreach ($query->posts as $post) {
            $entry = codroom_serialize($post, $lang, true);
            if ($entry) { $result[$key][] = $entry; }
        }
    }
    return rest_ensure_response($result);
}
function codroom_api_single(WP_REST_Request $request, $type) {
    $lang = $request['lang'];
    $slug = sanitize_title($request['slug']);
    $posts = get_posts(array_merge(codroom_query_args($lang, $type), array('name' => $slug, 'numberposts' => 1)));
    $entry = $posts ? codroom_serialize($posts[0], $lang, true) : null;
    if (!$entry) { return new WP_Error('codroom_not_found', 'Content not found.', array('status' => 404)); }
    return rest_ensure_response($entry);
}
add_action('rest_api_init', function () {
    $langarg = array('default' => 'fa', 'type' => 'string', 'enum' => codroom_languages());
    register_rest_route('codroom/v1', '/content', array(
        'methods' => 'GET', 'permission_callback' => '__return_true', 'callback' => 'codroom_api_collection',
        'args' => array(
            'lang' => $langarg,
            'page' => array('type' => 'integer', 'default' => 1, 'minimum' => 1, 'maximum' => 1000),
            'limit' => array('type' => 'integer', 'default' => 30, 'minimum' => 1, 'maximum' => 50),
            'search' => array('type' => 'string', 'default' => '', 'maxLength' => 200),
            'category' => array('type' => 'integer', 'minimum' => 1),
        ),
    ));
    foreach (array('article' => 'post', 'podcast' => 'codroom_podcast') as $route => $type) {
        register_rest_route('codroom/v1', '/' . $route . '/(?P<slug>[^/]+)', array(
            'methods' => 'GET', 'permission_callback' => '__return_true',
            'callback' => function ($request) use ($type) { return codroom_api_single($request, $type); },
            'args' => array('lang' => $langarg, 'slug' => array('type' => 'string', 'maxLength' => 200)),
        ));
    }
});

/** Standards-oriented RSS 2.0 with real audio enclosures. No generated episodes. */
add_filter('query_vars', function ($vars) { $vars[] = 'codroom_podcast_feed'; return $vars; });
add_action('template_redirect', function () {
    $lang = codroom_clean_lang(get_query_var('codroom_podcast_feed'));
    if (!$lang) { return; }
    $site = codroom_get_site($lang);
    $setting = get_option(CODROOM_OPTION, array());
    $email = $setting[$lang]['podcast_owner_email'] ?? '';
    $title = $site['podcast_title'] ?: 'Codroom Podcast';
    $landing = !empty($site['frontend_url']) ? untrailingslashit($site['frontend_url']) . '/' . $lang . '/podcast' : home_url('/');
    $description = $site['podcast_description'] ?: $site['description'];
    $items = get_posts(array_merge(codroom_query_args($lang, 'codroom_podcast'), array('numberposts' => 100)));
    $x = function ($value) { return htmlspecialchars((string) $value, ENT_XML1 | ENT_QUOTES, 'UTF-8'); };
    status_header(200);
    header('Content-Type: application/rss+xml; charset=UTF-8');
    echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
    echo '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>';
    echo '<title>' . $x($title) . '</title><link>' . $x($landing) . '</link><description>' . $x($description)
        . '</description><language>' . $x($lang) . '</language><atom:link href="' . $x(codroom_feed_url($lang)) . '" rel="self" type="application/rss+xml"/>';
    if ($site['podcast_image']) { echo '<itunes:image href="' . $x($site['podcast_image']) . '"/>'; }
    if (!empty($site['podcast_category'])) { echo '<itunes:category text="' . $x($site['podcast_category']) . '"/>'; }
    if (in_array($site['podcast_explicit'], array('yes', 'no'), true)) {
        echo '<itunes:explicit>' . ('yes' === $site['podcast_explicit'] ? 'true' : 'false') . '</itunes:explicit>';
    }
    if ($email && is_email($email)) {
        echo '<itunes:owner><itunes:name>Reyhaneh</itunes:name><itunes:email>' . $x($email) . '</itunes:email></itunes:owner>';
    }
    foreach ($items as $post) {
        $item = codroom_serialize($post, $lang);
        if (!$item || !$item['audio_bytes']) { continue; }
        $url = !empty($site['frontend_url']) ? $landing . '/' . $item['slug'] : get_permalink($post);
        echo '<item><title>' . $x($item['title']) . '</title><link>' . $x($url) . '</link>'
            . '<guid isPermaLink="false">' . $x('codroom-podcast-' . $item['id'] . '@' . wp_parse_url(home_url('/'), PHP_URL_HOST)) . '</guid>'
            . '<description>' . $x($item['excerpt']) . '</description><pubDate>' . $x(get_post_time(DATE_RSS, true, $post)) . '</pubDate>'
            . '<enclosure url="' . $x($item['audio_url']) . '" length="' . $x($item['audio_bytes']) . '" type="audio/mpeg"/>';
        if ($item['duration']) { echo '<itunes:duration>' . $x($item['duration']) . '</itunes:duration>'; }
        if ($item['image']['url']) { echo '<itunes:image href="' . $x($item['image']['url']) . '"/>'; }
        echo '</item>';
    }
    echo '</channel></rss>';
    exit;
});

/* Optional explicit staging-only taxonomy initialization command. */
if (defined('WP_CLI') && WP_CLI) {
    require_once __DIR__ . '/seed-categories.php';
}
