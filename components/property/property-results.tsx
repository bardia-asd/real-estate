import { ParamValue } from "@/hooks/use-query-params";
import { parsePropertyQuery } from "@/lib/properties/parse-query";
import { getProperties } from "@/services/properties";
import PropertyGrid from "./property-gird";
import PropertiesEmptyState from "../empty-states/properties-empty-state";
import PropertyPagination from "./property-pagination";

const PropertyResults = async ({
    searchParams,
}: {
    searchParams: Promise<ParamValue>;
}) => {
    const params = await searchParams;
    const query = parsePropertyQuery(params);

    const { items: properties, total } = await getProperties(query);
    console.log(properties);

    return (
        <div className="mt-6">
            {properties.length === 0 ? (
                <PropertiesEmptyState />
            ) : (
                <PropertyGrid
                    properties={properties}
                    view={query.view}
                    className="mt-10 lg:mt-12"
                />
            )}

            {total > 0 && (
                <PropertyPagination
                    total={total}
                    page={query.page}
                    params={params}
                />
            )}
        </div>
    );
};

export default PropertyResults;
