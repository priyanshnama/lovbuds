import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'package:lovbuds/core/config/app_config.dart';
import 'package:lovbuds/main.dart';

const _dev = AppConfig(env: AppEnv.dev, supabaseUrl: '', supabaseAnonKey: '');
const _prod = AppConfig(
  env: AppEnv.prod,
  supabaseUrl: 'https://example.supabase.co',
  supabaseAnonKey: 'key',
);

void main() {
  testWidgets('App starts and shows the name', (WidgetTester tester) async {
    await tester.pumpWidget(const LovbudsApp(config: _prod));

    expect(find.text('Lovbuds'), findsOneWidget);
  });

  testWidgets('Dev build shows the DEV ribbon, prod does not', (tester) async {
    await tester.pumpWidget(const LovbudsApp(config: _dev));
    expect(find.byType(Banner), findsOneWidget);

    await tester.pumpWidget(const LovbudsApp(config: _prod));
    expect(find.byType(Banner), findsNothing);
  });
}
