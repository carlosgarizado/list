const fs = require('node:fs');
const path = require('node:path');

function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const filePath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(filePath) : [filePath];
  });
}

function findMissingFiles(componentPath) {
  const basePath = componentPath.slice(0, -3);
  return ['.html', '.scss', '.spec.ts']
    .map(extension => basePath + extension)
    .filter(filePath => !fs.existsSync(filePath));
}

const components = listFiles('src/app').filter(filePath => /\.(component|page)\.ts$/.test(filePath));
const missingFiles = components.flatMap(findMissingFiles);
const invalidFolders = components.filter(componentPath => {
  const componentName = path.basename(componentPath).replace(/\.(component|page)\.ts$/, '');
  return path.basename(path.dirname(componentPath)) !== componentName;
});
missingFiles.push(...invalidFolders.map(componentPath => 'Dedicated component folder required: ' + componentPath));

const nativeControlPattern = /<(section|article|header|nav|main|button|input|select|progress|svg)(\s|>)/;
const nativeControls = listFiles('src/app').filter(filePath => filePath.endsWith('.html') && nativeControlPattern.test(fs.readFileSync(filePath, 'utf8')));
missingFiles.push(...nativeControls.map(filePath => 'Use Ionic components for visual controls and containers: ' + filePath));

if (missingFiles.length) {
  console.error('Each component requires TS, HTML, SCSS and SPEC files:\n' + missingFiles.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Verified four-file structure for ' + components.length + ' components.');
}
