import { render } from '@testing-library/react';
import { RichText } from '@/components/ui/rich-text';

test('[[n]] aparece como número estático, sem depender de animação', () => {
  const { container } = render(<RichText text="consolidating [[20,000]]+ SKUs" />);
  expect(container.querySelector('p')).toHaveTextContent('consolidating 20,000+ SKUs');
});
