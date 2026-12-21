/// The two environments the app runs in. Dev and prod use separate backends,
/// keys and app IDs, so test data never touches real users.
enum AppEnv {
  dev,
  prod;

  bool get isDev => this == AppEnv.dev;
  bool get isProd => this == AppEnv.prod;
}

/// Per-environment settings, passed in at build time with
/// `--dart-define-from-file=config/<env>.json` (see `config/*.example.json`).
class AppConfig {
  const AppConfig({
    required this.env,
    required this.supabaseUrl,
    required this.supabaseAnonKey,
  });

  final AppEnv env;
  final String supabaseUrl;
  final String supabaseAnonKey;

  static const _env = String.fromEnvironment('APP_ENV', defaultValue: 'dev');
  static const _url = String.fromEnvironment('SUPABASE_URL');
  static const _anonKey = String.fromEnvironment('SUPABASE_ANON_KEY');

  /// Reads the values the build was started with.
  factory AppConfig.fromEnvironment() => AppConfig.parse(
        env: _env,
        supabaseUrl: _url,
        supabaseAnonKey: _anonKey,
      );

  /// Builds a config from raw strings. An unknown environment name throws.
  /// A prod build with a missing backend address or key throws, so a release
  /// can never start half-configured. Dev may run without a backend for now.
  factory AppConfig.parse({
    required String env,
    required String supabaseUrl,
    required String supabaseAnonKey,
  }) {
    final parsed = AppEnv.values.asNameMap()[env];
    if (parsed == null) {
      throw StateError('Unknown APP_ENV "$env". Use "dev" or "prod".');
    }
    if (parsed.isProd && (supabaseUrl.isEmpty || supabaseAnonKey.isEmpty)) {
      throw StateError(
        'Prod build is missing SUPABASE_URL or SUPABASE_ANON_KEY. '
        'Build with --dart-define-from-file=config/prod.json.',
      );
    }
    return AppConfig(
      env: parsed,
      supabaseUrl: supabaseUrl,
      supabaseAnonKey: supabaseAnonKey,
    );
  }
}
