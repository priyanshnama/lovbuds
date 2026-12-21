import 'package:material_ui/material_ui.dart';

void main() {
  runApp(const LovbudsApp());
}

class LovbudsApp extends StatelessWidget {
  const LovbudsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Lovbuds',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: .fromSeed(
          seedColor: const Color(0xFFE8A0A0),
          brightness: Brightness.dark,
        ),
      ),
      home: const Scaffold(body: Center(child: Text('Lovbuds'))),
    );
  }
}
