function flattenInternal(obj, separator, prefix = '') {
  const flattened = {}

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = prefix ? `${prefix}${separator}${key}` : key

      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        // Recursively flatten nested objects
        Object.assign(flattened, flattenInternal(obj[key], separator, newKey))
      } else {
        // Add primitive values and arrays as-is
        flattened[newKey] = obj[key]
      }
    }
  }

  return flattened
}

export const flatten = (object, separator = '__') => flattenInternal(object, separator)
