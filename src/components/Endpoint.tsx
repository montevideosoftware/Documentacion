export enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  PATCH = "PATCH",
  DELETE = "DELETE",
}
import CodeBlock from "@theme/CodeBlock";

export default function Endpoint({
  method,
  endpoint,
  simple = false,
}: {
  method: HttpMethod;
  endpoint: string;
  simple?: boolean;
}) {
  if (simple)
    return <CodeBlock language="http">{`${method} ${endpoint}`}</CodeBlock>;

  return (
    <CodeBlock language="http">
      {`${method} ${endpoint} HTTP/1.1`}
      {"\n"}
      {`X-API-Key: <TU_API_KEY>`}
    </CodeBlock>
  );
}
