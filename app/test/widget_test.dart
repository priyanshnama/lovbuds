import 'package:flutter_test/flutter_test.dart';

import 'package:lovbuds/main.dart';

void main() {
  testWidgets('App starts and shows the name', (WidgetTester tester) async {
    await tester.pumpWidget(const LovbudsApp());

    expect(find.text('Lovbuds'), findsOneWidget);
  });
}
