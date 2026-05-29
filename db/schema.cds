namespace  exam.logistics;

using {cuid} from '@sap/cds/common';


type TransportMode :String enum{
    Sea ='S';
    Air='A';
    Rail='R';
}


entity Shipments:cuid{
    customer: String;
    mode: TransportMode;
    virtual totalWeight:  Decimal(10,2);
    virtual shippingFee:  Decimal(10,2);
    packages: Composition of many Packages on packages.parent= $self;
}


entity Packages:cuid{
    contents: String;
    weight: Decimal(10,2);
    parent: Association  to Shipments;
}