const RequiredIndicatore = () => {
    return (
        <span className="text-destructive">
            <span aria-hidden="true">*</span>
            <span className="sr-only">(الزامی)</span>
        </span>
    );
};

export default RequiredIndicatore;
