type OptType = "string" | "boolean" | "string[]";
type Schema = Record<string, {type: OptType, default: any, allow?: any[]}>

const schema: Schema = {
  target: {type: "string", default: "es2015", allow: ["es5", "es2016", "es2017", "es2018", "es2019", "es2020"]},
  module: {type: "string", default: "commonjs"},
  strict: {type: "boolean", default: false},
  ourDir: {type: "string", default: "./dist"},
  rootDir: {type: "string", default: "./src"},
  lib: { type: "string[]", default: []},
  declaration: {type: "boolean", default: false},
  sourceMap: {type: "boolean", default: false}
}

export function validateTSConfig(input: any) {
  const opts = input.compilerOptions || {};
  const config: any = {}, errors: string[] = [], warnings: string[] = [];
  for (const key in schema) {
    const {type, default: def, allow} = schema[key];
    let val = opts[key] ?? def;
    const isArr = type.endsWith("[]");
    const base = isArr ? type.slice(0, -2) : type;
    
    if (isArr && !Array.isArray(val)) errors.push(`${key} must be array`);
    if(!isArr && typeof val !== base) errors.push(`${key} must be ${base}`);
    
    if (allow && !Array.isArray(val) && !allow.includes(val)) errors.push(`${key} has invalid value`);
    
    config[key] = val;
  }
  
  for (const key in opts) 
    if(!schema[key]) warnings.push(`unknown option: ${key}`)
    
  return {config, errors, warnings}
}

// { compilerOptions: { target: "es2020", module: "commonjs", strict: true } }
// const result = validateTSConfig({ compilerOptions: { target: "es2020", module: "commonjs", strict: true } });