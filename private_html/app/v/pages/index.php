<div class="page-heading"><h1>Jegyzetek</h1><a class="button primary" href="<?php echo url('/note'); ?>">+ Új jegyzet</a></div>
<div class="note-lists">
<?php $has_notes = false; foreach ($groups as $list_key => $notes) { if (!$notes) { continue; } $has_notes = true; ?>
  <?php
    $list_title = $list_key === '' ? 'Kategória nélkül' : $list_key;
    $list_id = $list_key === '' ? 'list-uncategorized' : 'list-' . $list_key;
    $new_note_url = $list_key === '' ? '/note' : '/note?list=' . $list_key;
  ?>
  <section class="note-list<?php echo $list_key === '' ? ' note-list-full' : ''; ?>" aria-labelledby="<?php echo $list_id; ?>">
    <div class="list-heading"><h2 id="<?php echo $list_id; ?>"><?php echo $list_title; ?> <small><?php echo count($notes); ?></small></h2><a href="<?php echo url($new_note_url); ?>" aria-label="Új jegyzet: <?php echo $list_title; ?>">+ Új</a></div>
    <ul>
    <?php foreach ($notes as $note) { ?>
      <li><a class="note-link" href="<?php echo url('/note?id=' . (int) $note['id']); ?>"><span aria-hidden="true">▤</span> <?php echo note_html($note['title']); ?></a></li>
    <?php } ?>
    </ul>
  </section>
<?php } ?>
</div>
<?php if (!$has_notes) { ?><div class="empty-state"><h2>Még nincs jegyzeted.</h2><p>Hozd létre az első jegyzetedet.</p></div><?php } ?>
