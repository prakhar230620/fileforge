import Module from 'module';
// Hook node require to mock expo-file-system for desktop test execution
const originalRequire = (Module.prototype as any).require;
(Module.prototype as any).require = function (id: string) {
  if (id === 'expo-file-system') {
    return {
      File: class MockFile {
        uri: string;
        constructor(uri: string) { this.uri = uri; }
        bytes = async () => new Uint8Array();
        text = async () => 'mock text';
        write = async () => {};
        delete = async () => {};
        move = async () => {};
        copy = async () => {};
      },
      Directory: class MockDirectory {
        uri: string;
        exists = false;
        constructor(uri: string) { this.uri = uri; }
        create = async () => {};
        delete = async () => {};
      },
      Paths: {
        document: { uri: 'mock://document/' },
        cache: { uri: 'mock://cache/' },
        info: (uri: string) => ({ exists: false, isDirectory: false }),
      },
    };
  }
  return originalRequire.apply(this, arguments);
};

import { runConverterTests } from './converters.test';

const runAllTests = async () => {
  console.log('\n=============================================');
  console.log(' 🔥 FILEFORGE PREMIUM TEST RUNNER (OFFLINE) 🔥');
  console.log('=============================================\n');

  console.log('Running test suites...\n');
  const startTime = Date.now();

  try {
    const converterResults = await runConverterTests();

    let passedCount = 0;
    let failedCount = 0;

    converterResults.forEach((res) => {
      if (res.passed) {
        passedCount++;
        console.log(`  🟢  ✔  [PASSED]  ${res.name}`);
      } else {
        failedCount++;
        console.log(`  🔴  ✘  [FAILED]  ${res.name}`);
        if (res.error) {
          console.error(`       Error: ${res.error.message || res.error}`);
        }
      }
    });

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log('\n=============================================');
    console.log(` SUMMARY:`);
    console.log(`---------------------------------------------`);
    console.log(`  Total Executed : ${passedCount + failedCount}`);
    console.log(`  Passed         : ${passedCount}`);
    console.log(`  Failed         : ${failedCount}`);
    console.log(`  Execution Time : ${elapsed}s`);
    console.log('=============================================\n');

    if (failedCount > 0) {
      console.log('🔴 Some tests failed. Please investigate.');
      process.exit(1);
    } else {
      console.log('🟢 All tests passed successfully! Premium build is stable.');
      process.exit(0);
    }
  } catch (err: any) {
    console.error('Fatal error during test run:', err);
    process.exit(1);
  }
};

runAllTests();
