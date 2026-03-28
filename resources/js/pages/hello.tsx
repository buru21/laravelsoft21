type Props = {
    message: string;
};

export default function Hello({ message }: Props) {
    return (
        <div className="p-6">
            <h1>{message}</h1>
        </div>
    );
}
