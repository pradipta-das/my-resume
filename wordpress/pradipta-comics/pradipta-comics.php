<?php
/**
 * Plugin Name: Pradipta Comics
 * Description: Adds a "Comics" post type for the website's /comics pages, read through the REST API at wp/v2/comics.
 * Version:     1.0.0
 * Author:      Pradipta Das
 * Requires PHP: 7.4
 *
 * Posting a comic (about five minutes):
 *   - Title: the strip's name, e.g. "The Leaking Pen".
 *   - Featured image: the finished strip, with the speech bubbles drawn in.
 *     Fill in its alt text in the media library: what happens in the picture.
 *   - Excerpt: one line that sells it. Shown on the listing, in search results
 *     and in link previews.
 *   - Editor: "The lesson", a short paragraph or two on the point behind the
 *     joke. Links are welcome.
 *   - "Comic Details" below the editor: the dialogue as text, a related link
 *     and the LinkedIn post, once it's live.
 *   - Schedule it: set a future publish date and WordPress publishes it on time
 *     (the website shows it within five minutes).
 *
 * Strips are numbered by publish date, oldest first. The REST lock
 * (pradipta-rest-lock) keeps the endpoint private to the website.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const PRADIPTA_COMIC_POST_TYPE = 'comic';

/*
 * Fields, keyed by meta key: label, input type and help text.
 */
function pradipta_comic_fields() {
	return array(
		'comic_transcript'   => array( 'Dialogue', 'lines', "One line per bubble, as Speaker: text, e.g.\nDeveloper: Hi! Your pen's leaking.\nClient: So are my website's leads.\nA line without a speaker is shown as narration." ),
		'comic_link_label'   => array( 'Related link text', 'text', 'e.g. How much does a website cost in India?' ),
		'comic_link_url'     => array( 'Related link URL', 'url', 'https://pradipta.online/…' ),
		'comic_linkedin_url' => array( 'LinkedIn post URL', 'url', 'Paste it once the post is live, for "Discuss on LinkedIn"' ),
	);
}

/* =========================================================
   POST TYPE
========================================================= */

add_action( 'init', function () {
	register_post_type(
		PRADIPTA_COMIC_POST_TYPE,
		array(
			'labels'             => array(
				'name'               => 'Comics',
				'singular_name'      => 'Comic',
				'add_new_item'       => 'Add New Comic',
				'edit_item'          => 'Edit Comic',
				'new_item'           => 'New Comic',
				'search_items'       => 'Search Comics',
				'not_found'          => 'No comics yet.',
				'not_found_in_trash' => 'No comics in the trash.',
				'all_items'          => 'All Comics',
			),
			// No pages on this site (it redirects to pradipta.online), but
			// editable in the admin and readable by the website over REST.
			'public'             => false,
			'publicly_queryable' => false,
			'show_ui'            => true,
			'show_in_menu'       => true,
			'show_in_rest'       => true,
			'rest_base'          => 'comics',
			'menu_icon'          => 'dashicons-format-image',
			'menu_position'      => 22,
			'supports'           => array( 'title', 'editor', 'excerpt', 'thumbnail', 'revisions', 'custom-fields' ),
		)
	);

	foreach ( pradipta_comic_fields() as $key => $field ) {
		register_post_meta(
			PRADIPTA_COMIC_POST_TYPE,
			$key,
			array(
				'type'              => 'string',
				'single'            => true,
				'default'           => '',
				'show_in_rest'      => true,
				'sanitize_callback' => function ( $value ) use ( $field ) {
					return pradipta_comic_sanitize( $value, $field[1] );
				},
				'auth_callback'     => function () {
					return current_user_can( 'edit_posts' );
				},
			)
		);
	}
} );

function pradipta_comic_sanitize( $value, $type ) {
	$value = (string) $value;
	switch ( $type ) {
		case 'url':
			return esc_url_raw( trim( $value ) );
		case 'lines':
			return sanitize_textarea_field( $value );
		default:
			return sanitize_text_field( $value );
	}
}

/* =========================================================
   DETAILS PANEL
========================================================= */

add_action( 'add_meta_boxes_' . PRADIPTA_COMIC_POST_TYPE, function () {
	add_meta_box( 'pradipta-comic-details', 'Comic Details', 'pradipta_comic_details_box', null, 'normal', 'high' );
} );

function pradipta_comic_details_box( WP_Post $post ) {
	wp_nonce_field( 'pradipta_comic_save', 'pradipta_comic_nonce' );
	?>
	<style>
		.pcm-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px 24px; }
		.pcm-field label { display: block; font-weight: 600; margin-bottom: 4px; }
		.pcm-field input, .pcm-field textarea { width: 100%; }
		.pcm-field textarea { min-height: 130px; }
		.pcm-field.is-wide { grid-column: 1 / -1; }
		.pcm-field .description { margin-top: 4px; white-space: pre-line; }
	</style>
	<div class="pcm-grid">
		<?php foreach ( pradipta_comic_fields() as $key => $field ) : ?>
			<?php
			list( $label, $type, $help ) = $field;
			$value = get_post_meta( $post->ID, $key, true );
			?>
			<div class="pcm-field<?php echo 'lines' === $type ? ' is-wide' : ''; ?>">
				<label for="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $label ); ?></label>
				<?php if ( 'lines' === $type ) : ?>
					<textarea id="<?php echo esc_attr( $key ); ?>" name="<?php echo esc_attr( $key ); ?>"><?php echo esc_textarea( $value ); ?></textarea>
					<p class="description"><?php echo esc_html( $help ); ?></p>
				<?php else : ?>
					<input type="<?php echo 'url' === $type ? 'url' : 'text'; ?>" id="<?php echo esc_attr( $key ); ?>" name="<?php echo esc_attr( $key ); ?>" value="<?php echo esc_attr( $value ); ?>" placeholder="<?php echo esc_attr( $help ); ?>" />
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
	<?php
}

add_action( 'save_post_' . PRADIPTA_COMIC_POST_TYPE, function ( $post_id ) {
	if ( ! isset( $_POST['pradipta_comic_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['pradipta_comic_nonce'] ), 'pradipta_comic_save' ) ) {
		return;
	}
	if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || wp_is_post_revision( $post_id ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	foreach ( pradipta_comic_fields() as $key => $field ) {
		if ( isset( $_POST[ $key ] ) ) {
			update_post_meta( $post_id, $key, pradipta_comic_sanitize( wp_unslash( $_POST[ $key ] ), $field[1] ) );
		}
	}
} );

// The panel above edits these fields, so keep them out of the generic
// "Custom Fields" box (which 'custom-fields' support would otherwise show).
add_filter( 'is_protected_meta', function ( $protected, $meta_key ) {
	return 0 === strpos( $meta_key, 'comic_' ) ? true : $protected;
}, 10, 2 );

/* =========================================================
   ADMIN LIST COLUMNS
========================================================= */

add_filter( 'manage_' . PRADIPTA_COMIC_POST_TYPE . '_posts_columns', function ( $columns ) {
	return array(
		'cb'             => $columns['cb'],
		'comic_thumb'    => 'Strip',
		'title'          => 'Title',
		'comic_linkedin' => 'LinkedIn',
		'date'           => $columns['date'],
	);
} );

add_action( 'manage_' . PRADIPTA_COMIC_POST_TYPE . '_posts_custom_column', function ( $column, $post_id ) {
	if ( 'comic_thumb' === $column ) {
		echo get_the_post_thumbnail( $post_id, array( 80, 80 ) );
		return;
	}
	if ( 'comic_linkedin' === $column ) {
		echo get_post_meta( $post_id, 'comic_linkedin_url', true ) ? '✓' : '–';
	}
}, 10, 2 );
