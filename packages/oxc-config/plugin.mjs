const selectorRule = (selector, message) => ({
  create: (context) => ({ [selector]: (node) => context.report({ node, message }) }),
});

const allowedComment = /^\s*(eslint-|oxlint-|@ts-expect-error|\$Expect(Type|Error)\b|GraphQL\b)|^\/\s*<reference /;

const noComments = {
  create: (context) => ({
    Program: () => {
      context.sourceCode
        .getAllComments()
        .filter((comment) => comment.type !== 'Shebang' && !allowedComment.test(comment.value))
        .forEach((comment) =>
          context.report({ node: comment, message: 'Remove the comment. Code must explain itself.' }),
        );
    },
  }),
};

export default {
  meta: { name: 'cutting' },
  rules: {
    'no-comments': noComments,
    'no-react-namespace': selectorRule(
      "MemberExpression[object.name='React'], JSXMemberExpression[object.name='React']",
      'Avoid using React.*. Use named imports instead.',
    ),
    'no-react-namespace-types': selectorRule(
      "TSTypeReference > TSQualifiedName[left.name='React']",
      'Avoid using the global `React.` namespace for types (e.g. `React.MouseEvent`). Import the type directly instead.',
    ),
    'no-browser-storage': selectorRule(
      'Identifier[name=/^(localStorage|sessionStorage)$/]',
      'Do not touch browser storage in a test. Pass an in-memory storage to the code under test.',
    ),
    'no-vi-mock': selectorRule(
      "CallExpression[callee.object.name='vi'][callee.property.name=/^(mock|doMock)$/]",
      'Do not mock modules. Run the real code.',
    ),
    'no-stub-global': selectorRule(
      "CallExpression[callee.object.name='vi'][callee.property.name='stubGlobal']",
      'Do not replace a global in a test, fetch included. Stub a browser API that jsdom lacks once, in the test setup file.',
    ),
    'no-text-queries': selectorRule(
      'CallExpression[callee.name=/^(get|query|find)(All)?ByText$/], CallExpression[callee.property.name=/^(get|query|find)(All)?ByText$/]',
      'Do not find an element by its text: the test breaks when the wording changes. Use getByTestId.',
    ),
    'no-fire-event': selectorRule(
      "CallExpression[callee.name='fireEvent'], CallExpression[callee.object.name='fireEvent']",
      'Do not use fireEvent. Use userEvent, which acts as a user does.',
    ),
    'no-callback-called': selectorRule(
      'CallExpression[callee.property.name=/^(toHaveBeen(Called|LastCalled|NthCalled)|toBeCalled)/]',
      'Do not assert that a callback was called. Assert on what the user sees.',
    ),
    'no-wait-timeout': selectorRule(
      ':matches(CallExpression[callee.name=/^(waitFor|find(All)?By)/], CallExpression[callee.property.name=/^(waitFor|find(All)?By)/]) > ObjectExpression > Property[key.name="timeout"]',
      'Do not set a wait timeout. Find out why the element is late.',
    ),
    'no-aria-state-assert': selectorRule(
      'CallExpression[callee.property.name=/^(toHaveAttribute|getAttribute)$/][arguments.0.value=/^aria-/]',
      'Do not assert on an aria attribute. Query by role with its state, such as getByRole("tab", { selected: true }).',
    ),
    'no-translated-role-name': selectorRule(
      ':matches(CallExpression[callee.name=/^(get|query|find)(All)?ByRole$/], CallExpression[callee.property.name=/^(get|query|find)(All)?ByRole$/]) > ObjectExpression > Property[key.name="name"]:matches([value.type="Literal"], [value.type="TemplateLiteral"])',
      'Do not find a role by its name: the test breaks when the wording changes. Use getByTestId.',
    ),
    'no-test-code-imports': selectorRule(
      String.raw`:matches(ImportDeclaration, ExportNamedDeclaration, ExportAllDeclaration)[source.value=/^(@storybook\/|storybook\/|msw(\/|$)|vitest$|@testing-library\/)/]`,
      'App code must not import test or story packages. Move the helper to a .test or .stories file, __mocks__ or .storybook.',
    ),
  },
};
