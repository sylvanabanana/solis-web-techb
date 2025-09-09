let addPropertyControls = (..._args: any[]) => {};
let ControlType: any = {};
try {
  // @ts-ignore
  ({ addPropertyControls, ControlType } = require('framer'));
} catch (e) {
  // running outside Framer, safe no-op
}
export { addPropertyControls, ControlType };