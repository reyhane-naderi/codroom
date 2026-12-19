/* Use WordPress's native media picker; the server validates MP3 attachments again. */
jQuery(function ($) {
  $('#codroom_media_pick').on('click', function (event) {
    event.preventDefault();
    const frame = wp.media({
      title: 'Select a real MP3 podcast recording',
      library: { type: 'audio' },
      button: { text: 'Select recording' },
      multiple: false
    });
    frame.on('select', function () {
      const file = frame.state().get('selection').first().toJSON();
      $('#codroom_audio_id').val(file.id);
    });
    frame.open();
  });
});
