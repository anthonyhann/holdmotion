export const splitEmphasis = (title: string, emphasis: string) => {
  const index = title.indexOf(emphasis);
  if (emphasis.length === 0 || index < 0) {
    return [{text: title, hold: false}];
  }
  return [
    {text: title.slice(0, index), hold: false},
    {text: title.slice(index, index + emphasis.length), hold: true},
    {text: title.slice(index + emphasis.length), hold: false},
  ].filter((part) => part.text.length > 0);
};
