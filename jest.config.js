// MSW y parte de sus dependencias solo se publican como ES Modules,
// por lo que Babel debe transformarlas para que Jest pueda cargarlas.
const esModules = ['msw', '@msw', '@mswjs', '@open-draft', 'cookie', 'rettime', 'until-async']

export default {
  testEnvironment: '<rootDir>/src/test/environment.js',
  testEnvironmentOptions: { url: 'http://localhost:5173/' },
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  transform: { '\\.[cm]?jsx?$': 'babel-jest' },
  transformIgnorePatterns: [`/node_modules/(?!(${esModules.join('|')})/)`],

  collectCoverage: true,
  // Todo el código de la aplicación cuenta, incluso los archivos sin pruebas.
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
    '!src/test/**',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'html', 'lcov'],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70 },
  },
}
