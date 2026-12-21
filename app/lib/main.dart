import 'package:material_ui/material_ui.dart';

import 'core/config/app_config.dart';

void main() {
  runApp(LovbudsApp(config: AppConfig.fromEnvironment()));
}

class LovbudsApp extends StatelessWidget {
  const LovbudsApp({super.key, required this.config});

  final AppConfig config;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: config.env.isDev ? 'Lovbuds Dev' : 'Lovbuds',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: .fromSeed(
          seedColor: const Color(0xFFE8A0A0),
          brightness: Brightness.dark,
        ),
      ),
      // A visible DEV ribbon so a test build is never mistaken for the real app.
      builder: (context, child) => config.env.isDev
          ? Banner(
              message: 'DEV',
              location: BannerLocation.topEnd,
              child: child,
            )
          : child ?? const SizedBox.shrink(),
      home: const Scaffold(body: Center(child: Text('Lovbuds'))),
    );
  }
}
