import * as React from 'react';

type WhenProps = {
  children: React.ReactNode;
  isTrue?: boolean;
  limit?: number;
};

type IfProps = {
  children: React.ReactNode;
  isTrue: boolean;
};

type ElseProps = {
  children: React.ReactNode;
};

const RenderWhen = ({ limit = 1, isTrue = true, children }: WhenProps) => {
  const result = React.useMemo(() => {
    if (!isTrue) return null;

    const matched: React.ReactNode[] = [];
    let fallback: React.ReactNode = null;

    React.Children.forEach(children, (child) => {
      if (!React.isValidElement(child)) return;

      if (child.type === RenderWhen.Else) {
        fallback = child;
        return;
      }

      if (
        child.type === RenderWhen.If &&
        (child.props as IfProps).isTrue &&
        matched.length < limit
      ) {
        matched.push(child);
      }
    });

    return matched.length > 0 ? matched : fallback;
  }, [children, isTrue, limit]);

  return <>{result}</>;
};

RenderWhen.If = ({ children }: IfProps): React.ReactElement => <>{children}</>;
RenderWhen.Else = ({ children }: ElseProps): React.ReactElement => <>{children}</>;

export default RenderWhen;