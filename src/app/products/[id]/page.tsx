type Props = {
  params: {
    id: string;
  };
};

const Page = ({ params }: Props) => {
  const id1 = params.id;

  return (
    <div>
      <p>Dynamic route ID: {id1}</p>
    </div>
  );
};

export default Page;
