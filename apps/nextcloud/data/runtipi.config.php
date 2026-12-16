<?php
$CONFIG = array(
  'default_phone_region' => getenv('NEXTCLOUD_DEFAULT_PHONE_REGION') ?: 'US',
  'maintenance_window_start' => (int) (getenv('NEXTCLOUD_MAINTENANCE_WINDOW') !== false ? getenv('NEXTCLOUD_MAINTENANCE_WINDOW') : 1),
);
