/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  coverageDirectory: "coverage",
  collectCoverage: true,
  coverageReporters: ["text", "html"],
  reporters: [
    "default",
    ["jest-stare", {
      "resultDir": "jest-stare",
      "reportTitle": "Reporte de pruebas",
      "coverageLink": "../coverage/lcov-report/index.html"
    }]
  ],
  globals: {
    "ts-jest": {
      tsconfig: "tsconfig.json"
    }
  }
};
