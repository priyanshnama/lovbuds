import 'package:flutter_test/flutter_test.dart';

import 'package:lovbuds/core/config/app_config.dart';

void main() {
  test('parses dev without backend values', () {
    final c = AppConfig.parse(env: 'dev', supabaseUrl: '', supabaseAnonKey: '');
    expect(c.env, AppEnv.dev);
  });

  test('parses prod with backend values', () {
    final c = AppConfig.parse(
      env: 'prod',
      supabaseUrl: 'https://example.supabase.co',
      supabaseAnonKey: 'key',
    );
    expect(c.env.isProd, isTrue);
  });

  test('prod without backend values throws', () {
    expect(
      () => AppConfig.parse(env: 'prod', supabaseUrl: '', supabaseAnonKey: ''),
      throwsStateError,
    );
  });

  test('unknown environment throws', () {
    expect(
      () => AppConfig.parse(env: 'staging', supabaseUrl: '', supabaseAnonKey: ''),
      throwsStateError,
    );
  });
}
