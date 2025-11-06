type KeyExtractor = ((item: any, index: number) => string) | undefined;

export const KeyExtractor: KeyExtractor = (item, index) => {
  return index.toString()
}