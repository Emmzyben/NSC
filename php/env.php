<?php

/**
 * env.php — Application environment configuration
 *
 * Define all environment variables here. These are registered via putenv()
 * so that getenv() calls in config.php resolve correctly.
 */

$env = [
    // --- Database ---------------------------------------------
    'DB_HOST' => 'localhost',
    'DB_NAME' => 'finora',
    'DB_USER' => 'root',
    'DB_PASS' => '',

    // --- Application ------------------------------------------
    'APP_NAME' => 'White Park Capitals API',
    'JWT_SECRET' => 'lsjnorhworusornjcsndsodsowuoroi',
    'JWT_TTL' => '86400',
];

foreach ($env as $key => $value) {
    // Only set if not already defined by a real system env var
    if (getenv($key) === false) {
        putenv("$key=$value");
        $_ENV[$key] = $value;
        $_SERVER[$key] = $value;
    }
}
