var App = {
  init: function () {
    var note_form = document.getElementById('note-form');
    var delete_form = document.querySelector('[data-confirm]');
    var dirty = false;
    var leaving = false;
    if (note_form) {
      var content = document.getElementById('note-content');
      var count = document.getElementById('character-count');
      var cursor_position = document.getElementById('cursor-position');
      var update_count = function () { count.textContent = content.value.length + ' karakter'; };
      var update_position = function () {
        var offset = content.selectionDirection === 'backward' ? content.selectionStart : content.selectionEnd;
        var preceding_text = content.value.slice(0, offset);
        var line = 1;
        var line_start = 0;
        for (var newline = preceding_text.indexOf('\n'); newline !== -1; newline = preceding_text.indexOf('\n', line_start)) {
          line++;
          line_start = newline + 1;
        }
        var column = Array.from(preceding_text.slice(line_start)).length + 1;
        var position_text = line + '. sor, ' + column + '. oszlop';
        if (cursor_position.textContent !== position_text) { cursor_position.textContent = position_text; }
      };
      update_count();
      update_position();
      ['input', 'focus', 'click', 'keyup', 'select', 'selectionchange'].forEach(function (event_name) {
        content.addEventListener(event_name, update_position);
      });
      document.addEventListener('selectionchange', function () {
        if (document.activeElement === content) { update_position(); }
      });
      note_form.addEventListener('input', function () {
        dirty = true;
        document.getElementById('save-status').textContent = 'Nem mentett módosítások';
        update_count();
      });
      note_form.addEventListener('change', function () { dirty = true; });
      note_form.addEventListener('submit', function () { leaving = true; });
      document.addEventListener('keydown', function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
          event.preventDefault();
          if (note_form.requestSubmit) { note_form.requestSubmit(); }
          else if (note_form.checkValidity()) { leaving = true; note_form.submit(); }
        }
      });
      window.addEventListener('beforeunload', function (event) {
        if (dirty && !leaving) { event.preventDefault(); event.returnValue = ''; }
      });
    }
    if (delete_form) {
      delete_form.addEventListener('submit', function (event) {
        if (!window.confirm(delete_form.getAttribute('data-confirm'))) { event.preventDefault(); }
        else { leaving = true; }
      });
    }
  }
};
