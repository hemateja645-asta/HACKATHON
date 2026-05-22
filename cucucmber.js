module.exports = {
  default: {
    require: ['features/support/hooks.js', 'features/step_definitions/**/*.js'],
    paths: ['features/**/*.feature'],
    format: ['progress', 'json:reports/cucumber_report.json'],
    timeout: 70000
  }
};