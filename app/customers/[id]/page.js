import CustomerDetail from '../../../components/CustomerDetail';

export default async function CustomerPage({ params }) {
  const { id } = await params;
  return <CustomerDetail id={id}/>;
}
