// Shared scope order for each palette. Roles that a parser merges use that parser's closest match.
export const syntaxRoles = [
  'plain', 'comment', 'keyword', 'string', 'number', 'boolean', 'function',
  'variable', 'constant', 'class', 'type', 'property', 'operator', 'punctuation',
  'tag', 'attribute', 'regex',
];

function palette(id, label, scheme, surface, colors) {
  return { id, label, scheme, surface, colors: Object.fromEntries(
    syntaxRoles.map((role, index) => [role, colors[index]]),
  ) };
}

export const palettes = [
  palette('soft-dark', 'Soft Syntax Dark', 'dark', '#272727', [
    '#D4D4D4', '#9B9B9B', '#C9B5E1', '#B0C7AA', '#D5BA96', '#D5BA96', '#A5C4D8',
    '#D4D4D4', '#DDAC9D', '#D8C691', '#D8C691', '#B5C6D0', '#A8C7C1', '#B7B7BC',
    '#C4B8D9', '#D5BA96', '#AEC7B6',
  ]),
  palette('soft-light', 'Soft Syntax Light', 'light', '#F6F6F6', [
    '#303030', '#666866', '#79549F', '#487141', '#855B29', '#855B29', '#376C8B',
    '#303030', '#944C43', '#765E25', '#765E25', '#456478', '#366C66', '#565963',
    '#745487', '#855B29', '#426D55',
  ]),
  palette('chat-dark', 'ChatGPT-inspired Dark', 'dark', '#232323', [
    '#D4D4D4', '#8B949E', '#C678DD', '#98C379', '#D19A66', '#D19A66', '#61AFEF',
    '#E7838C', '#D19A66', '#E5C07B', '#E5C07B', '#ABD0E7', '#56B6C2', '#ABB2BF',
    '#E7838C', '#E5C07B', '#56B6C2',
  ]),
  palette('chat-light', 'ChatGPT-inspired Light', 'light', '#F8F8F8', [
    '#242424', '#626B76', '#A626A4', '#407A36', '#805900', '#805900', '#285EA8',
    '#B43E48', '#B43E48', '#805900', '#805900', '#285EA8', '#206E79', '#4B5563',
    '#B43E48', '#805900', '#206E79',
  ]),
  palette('github-dark', 'GitHub Dark', 'dark', '#0D1117', [
    '#E6EDF3', '#8B949E', '#FF7B72', '#A5D6FF', '#79C0FF', '#79C0FF', '#D2A8FF',
    '#FFA657', '#79C0FF', '#FFA657', '#FFA657', '#79C0FF', '#FF7B72', '#E6EDF3',
    '#7EE787', '#79C0FF', '#A5D6FF',
  ]),
  palette('github-light', 'GitHub Light', 'light', '#F6F8FA', [
    '#1F2328', '#59636E', '#CF222E', '#0A3069', '#0550AE', '#0550AE', '#8250DF',
    '#953800', '#0550AE', '#953800', '#953800', '#0550AE', '#CF222E', '#1F2328',
    '#116329', '#0550AE', '#0A3069',
  ]),
  palette('one-dark', 'One Dark', 'dark', '#282C34', [
    '#ABB2BF', '#9299A7', '#C586DA', '#98C379', '#D19A66', '#D19A66', '#61AFEF',
    '#EB8289', '#D19A66', '#E5C07B', '#E5C07B', '#EB8289', '#56B6C2', '#ABB2BF',
    '#EB8289', '#D19A66', '#56B6C2',
  ]),
  palette('tokyo-night', 'Tokyo Night', 'dark', '#1A1B26', [
    '#C0CAF5', '#8994B9', '#BB9AF7', '#9ECE6A', '#FF9E64', '#FF9E64', '#7AA2F7',
    '#C0CAF5', '#FF9E64', '#2AC3DE', '#2AC3DE', '#73DACA', '#89DDFF', '#A9B1D6',
    '#F7768E', '#E0AF68', '#B4F9F8',
  ]),
  palette('nord', 'Nord', 'dark', '#2E3440', [
    '#ECEFF4', '#A0AABB', '#88C0D0', '#A3BE8C', '#C1A0BC', '#8BA9C6', '#88C0D0',
    '#D8DEE9', '#C1A0BC', '#8FBCBB', '#8FBCBB', '#D8DEE9', '#8BA9C6', '#D8DEE9',
    '#8BA9C6', '#EBCB8B', '#EBCB8B',
  ]),
  palette('catppuccin', 'Catppuccin Mocha', 'dark', '#1E1E2E', [
    '#CDD6F4', '#9399B2', '#CBA6F7', '#A6E3A1', '#FAB387', '#FAB387', '#89B4FA',
    '#CDD6F4', '#FAB387', '#F9E2AF', '#F9E2AF', '#B4BEFE', '#89DCEB', '#BAC2DE',
    '#F38BA8', '#F9E2AF', '#F5C2E7',
  ]),
  palette('dracula', 'Dracula', 'dark', '#282A36', [
    '#F8F8F2', '#959BC3', '#FF79C6', '#F1FA8C', '#BD93F9', '#BD93F9', '#50FA7B',
    '#F8F8F2', '#BD93F9', '#8BE9FD', '#8BE9FD', '#F8F8F2', '#FF79C6', '#F8F8F2',
    '#FF79C6', '#50FA7B', '#FFB86C',
  ]),
];
