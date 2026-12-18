import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  bigint: { input: any; output: any; }
  bpchar: { input: any; output: any; }
  date: { input: any; output: any; }
  jsonb: { input: any; output: any; }
  numeric: { input: any; output: any; }
  smallint: { input: any; output: any; }
  timestamp: { input: any; output: any; }
  timestamptz: { input: any; output: any; }
  uuid: { input: any; output: any; }
};

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export type Boolean_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Boolean']['input']>;
  _gt?: InputMaybe<Scalars['Boolean']['input']>;
  _gte?: InputMaybe<Scalars['Boolean']['input']>;
  _in?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Boolean']['input']>;
  _lte?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<Scalars['Boolean']['input']>;
  _nin?: InputMaybe<Array<Scalars['Boolean']['input']>>;
};

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type Int_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _in?: InputMaybe<Array<Scalars['Int']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
  _neq?: InputMaybe<Scalars['Int']['input']>;
  _nin?: InputMaybe<Array<Scalars['Int']['input']>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Array_Comparison_Exp = {
  /** is the array contained in the given array value */
  _contained_in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the array contain the given value */
  _contains?: InputMaybe<Array<Scalars['String']['input']>>;
  _eq?: InputMaybe<Array<Scalars['String']['input']>>;
  _gt?: InputMaybe<Array<Scalars['String']['input']>>;
  _gte?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Array<Scalars['String']['input']>>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Array<Scalars['String']['input']>>;
  _lte?: InputMaybe<Array<Scalars['String']['input']>>;
  _neq?: InputMaybe<Array<Scalars['String']['input']>>;
  _nin?: InputMaybe<Array<Array<Scalars['String']['input']>>>;
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _gt?: InputMaybe<Scalars['String']['input']>;
  _gte?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<Scalars['String']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the column match the given pattern */
  _like?: InputMaybe<Scalars['String']['input']>;
  _lt?: InputMaybe<Scalars['String']['input']>;
  _lte?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<Scalars['String']['input']>;
};

export type Abort_Multipart_Upload_Output = {
  __typename?: 'abort_multipart_upload_output';
  success: Scalars['Boolean']['output'];
};

export type Add_Affiliate_Code_Output = {
  __typename?: 'add_affiliate_code_output';
  code_id: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

/** columns and relationships of "affiliate_codes" */
export type Affiliate_Codes = {
  __typename?: 'affiliate_codes';
  /** An object relationship */
  affiliate: Affiliates;
  affiliate_id: Scalars['uuid']['output'];
  code: Scalars['String']['output'];
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  is_primary?: Maybe<Scalars['Boolean']['output']>;
  redirect_path?: Maybe<Scalars['String']['output']>;
};

/** order by aggregate values of table "affiliate_codes" */
export type Affiliate_Codes_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Affiliate_Codes_Max_Order_By>;
  min?: InputMaybe<Affiliate_Codes_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "affiliate_codes". All fields are combined with a logical 'AND'. */
export type Affiliate_Codes_Bool_Exp = {
  _and?: InputMaybe<Array<Affiliate_Codes_Bool_Exp>>;
  _not?: InputMaybe<Affiliate_Codes_Bool_Exp>;
  _or?: InputMaybe<Array<Affiliate_Codes_Bool_Exp>>;
  affiliate?: InputMaybe<Affiliates_Bool_Exp>;
  affiliate_id?: InputMaybe<Uuid_Comparison_Exp>;
  code?: InputMaybe<String_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  is_primary?: InputMaybe<Boolean_Comparison_Exp>;
  redirect_path?: InputMaybe<String_Comparison_Exp>;
};

/** order by max() on columns of table "affiliate_codes" */
export type Affiliate_Codes_Max_Order_By = {
  affiliate_id?: InputMaybe<Order_By>;
  code?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  redirect_path?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "affiliate_codes" */
export type Affiliate_Codes_Min_Order_By = {
  affiliate_id?: InputMaybe<Order_By>;
  code?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  redirect_path?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "affiliate_codes" */
export type Affiliate_Codes_Mutation_Response = {
  __typename?: 'affiliate_codes_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Affiliate_Codes>;
};

/** Ordering options when selecting data from "affiliate_codes". */
export type Affiliate_Codes_Order_By = {
  affiliate?: InputMaybe<Affiliates_Order_By>;
  affiliate_id?: InputMaybe<Order_By>;
  code?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  is_primary?: InputMaybe<Order_By>;
  redirect_path?: InputMaybe<Order_By>;
};

/** primary key columns input for table: affiliate_codes */
export type Affiliate_Codes_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "affiliate_codes" */
export enum Affiliate_Codes_Select_Column {
  /** column name */
  AffiliateId = 'affiliate_id',
  /** column name */
  Code = 'code',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  IsPrimary = 'is_primary',
  /** column name */
  RedirectPath = 'redirect_path'
}

/** input type for updating data in table "affiliate_codes" */
export type Affiliate_Codes_Set_Input = {
  redirect_path?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "affiliate_codes" */
export type Affiliate_Codes_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Affiliate_Codes_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Affiliate_Codes_Stream_Cursor_Value_Input = {
  affiliate_id?: InputMaybe<Scalars['uuid']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  is_primary?: InputMaybe<Scalars['Boolean']['input']>;
  redirect_path?: InputMaybe<Scalars['String']['input']>;
};

export type Affiliate_Codes_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Affiliate_Codes_Set_Input>;
  /** filter the rows which have to be updated */
  where: Affiliate_Codes_Bool_Exp;
};

/** columns and relationships of "affiliate_terms" */
export type Affiliate_Terms = {
  __typename?: 'affiliate_terms';
  commission_percent: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
};

/** Boolean expression to filter rows from the table "affiliate_terms". All fields are combined with a logical 'AND'. */
export type Affiliate_Terms_Bool_Exp = {
  _and?: InputMaybe<Array<Affiliate_Terms_Bool_Exp>>;
  _not?: InputMaybe<Affiliate_Terms_Bool_Exp>;
  _or?: InputMaybe<Array<Affiliate_Terms_Bool_Exp>>;
  commission_percent?: InputMaybe<Int_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
};

/** Ordering options when selecting data from "affiliate_terms". */
export type Affiliate_Terms_Order_By = {
  commission_percent?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
};

/** select columns of table "affiliate_terms" */
export enum Affiliate_Terms_Select_Column {
  /** column name */
  CommissionPercent = 'commission_percent',
  /** column name */
  Slug = 'slug'
}

/** Streaming cursor of the table "affiliate_terms" */
export type Affiliate_Terms_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Affiliate_Terms_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Affiliate_Terms_Stream_Cursor_Value_Input = {
  commission_percent?: InputMaybe<Scalars['Int']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "affiliates" */
export type Affiliates = {
  __typename?: 'affiliates';
  /** An array relationship */
  codes: Array<Affiliate_Codes>;
  /** A computed field, executes function "affiliate_commission_percent" */
  commission_percent?: Maybe<Scalars['Int']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  is_active?: Maybe<Scalars['Boolean']['output']>;
};


/** columns and relationships of "affiliates" */
export type AffiliatesCodesArgs = {
  distinct_on?: InputMaybe<Array<Affiliate_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliate_Codes_Order_By>>;
  where?: InputMaybe<Affiliate_Codes_Bool_Exp>;
};

/** Boolean expression to filter rows from the table "affiliates". All fields are combined with a logical 'AND'. */
export type Affiliates_Bool_Exp = {
  _and?: InputMaybe<Array<Affiliates_Bool_Exp>>;
  _not?: InputMaybe<Affiliates_Bool_Exp>;
  _or?: InputMaybe<Array<Affiliates_Bool_Exp>>;
  codes?: InputMaybe<Affiliate_Codes_Bool_Exp>;
  commission_percent?: InputMaybe<Int_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  is_active?: InputMaybe<Boolean_Comparison_Exp>;
};

/** Ordering options when selecting data from "affiliates". */
export type Affiliates_Order_By = {
  codes_aggregate?: InputMaybe<Affiliate_Codes_Aggregate_Order_By>;
  commission_percent?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  is_active?: InputMaybe<Order_By>;
};

/** select columns of table "affiliates" */
export enum Affiliates_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  IsActive = 'is_active'
}

/** Streaming cursor of the table "affiliates" */
export type Affiliates_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Affiliates_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Affiliates_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
};

/** columns and relationships of "asset_imports" */
export type Asset_Imports = {
  __typename?: 'asset_imports';
  /** An object relationship */
  asset?: Maybe<Assets>;
  asset_id?: Maybe<Scalars['uuid']['output']>;
  bytes: Scalars['bigint']['output'];
  code?: Maybe<Scalars['String']['output']>;
  dismissed_at?: Maybe<Scalars['timestamptz']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  finished_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  phase: Scalars['String']['output'];
  source_url: Scalars['String']['output'];
  started_at: Scalars['timestamptz']['output'];
  status: Scalars['String']['output'];
  total_bytes: Scalars['bigint']['output'];
  /** An object relationship */
  user: Users;
};

/** Boolean expression to filter rows from the table "asset_imports". All fields are combined with a logical 'AND'. */
export type Asset_Imports_Bool_Exp = {
  _and?: InputMaybe<Array<Asset_Imports_Bool_Exp>>;
  _not?: InputMaybe<Asset_Imports_Bool_Exp>;
  _or?: InputMaybe<Array<Asset_Imports_Bool_Exp>>;
  asset?: InputMaybe<Assets_Bool_Exp>;
  asset_id?: InputMaybe<Uuid_Comparison_Exp>;
  bytes?: InputMaybe<Bigint_Comparison_Exp>;
  code?: InputMaybe<String_Comparison_Exp>;
  dismissed_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  error?: InputMaybe<String_Comparison_Exp>;
  finished_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  phase?: InputMaybe<String_Comparison_Exp>;
  source_url?: InputMaybe<String_Comparison_Exp>;
  started_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  total_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
};

/** response of any mutation on the table "asset_imports" */
export type Asset_Imports_Mutation_Response = {
  __typename?: 'asset_imports_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Asset_Imports>;
};

/** Ordering options when selecting data from "asset_imports". */
export type Asset_Imports_Order_By = {
  asset?: InputMaybe<Assets_Order_By>;
  asset_id?: InputMaybe<Order_By>;
  bytes?: InputMaybe<Order_By>;
  code?: InputMaybe<Order_By>;
  dismissed_at?: InputMaybe<Order_By>;
  error?: InputMaybe<Order_By>;
  finished_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  phase?: InputMaybe<Order_By>;
  source_url?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  total_bytes?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
};

/** primary key columns input for table: asset_imports */
export type Asset_Imports_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "asset_imports" */
export enum Asset_Imports_Select_Column {
  /** column name */
  AssetId = 'asset_id',
  /** column name */
  Bytes = 'bytes',
  /** column name */
  Code = 'code',
  /** column name */
  DismissedAt = 'dismissed_at',
  /** column name */
  Error = 'error',
  /** column name */
  FinishedAt = 'finished_at',
  /** column name */
  Id = 'id',
  /** column name */
  Phase = 'phase',
  /** column name */
  SourceUrl = 'source_url',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  Status = 'status',
  /** column name */
  TotalBytes = 'total_bytes'
}

/** input type for updating data in table "asset_imports" */
export type Asset_Imports_Set_Input = {
  dismissed_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "asset_imports" */
export type Asset_Imports_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Asset_Imports_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Asset_Imports_Stream_Cursor_Value_Input = {
  asset_id?: InputMaybe<Scalars['uuid']['input']>;
  bytes?: InputMaybe<Scalars['bigint']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  dismissed_at?: InputMaybe<Scalars['timestamptz']['input']>;
  error?: InputMaybe<Scalars['String']['input']>;
  finished_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  phase?: InputMaybe<Scalars['String']['input']>;
  source_url?: InputMaybe<Scalars['String']['input']>;
  started_at?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  total_bytes?: InputMaybe<Scalars['bigint']['input']>;
};

export type Asset_Imports_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Asset_Imports_Set_Input>;
  /** filter the rows which have to be updated */
  where: Asset_Imports_Bool_Exp;
};

/** columns and relationships of "asset_tag_counts" */
export type Asset_Tag_Counts = {
  __typename?: 'asset_tag_counts';
  asset_count?: Maybe<Scalars['Int']['output']>;
  tag?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "asset_tag_counts" */
export type Asset_Tag_Counts_Aggregate = {
  __typename?: 'asset_tag_counts_aggregate';
  aggregate?: Maybe<Asset_Tag_Counts_Aggregate_Fields>;
  nodes: Array<Asset_Tag_Counts>;
};

/** aggregate fields of "asset_tag_counts" */
export type Asset_Tag_Counts_Aggregate_Fields = {
  __typename?: 'asset_tag_counts_aggregate_fields';
  avg?: Maybe<Asset_Tag_Counts_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Asset_Tag_Counts_Max_Fields>;
  min?: Maybe<Asset_Tag_Counts_Min_Fields>;
  stddev?: Maybe<Asset_Tag_Counts_Stddev_Fields>;
  stddev_pop?: Maybe<Asset_Tag_Counts_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Asset_Tag_Counts_Stddev_Samp_Fields>;
  sum?: Maybe<Asset_Tag_Counts_Sum_Fields>;
  var_pop?: Maybe<Asset_Tag_Counts_Var_Pop_Fields>;
  var_samp?: Maybe<Asset_Tag_Counts_Var_Samp_Fields>;
  variance?: Maybe<Asset_Tag_Counts_Variance_Fields>;
};


/** aggregate fields of "asset_tag_counts" */
export type Asset_Tag_Counts_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Asset_Tag_Counts_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Asset_Tag_Counts_Avg_Fields = {
  __typename?: 'asset_tag_counts_avg_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "asset_tag_counts". All fields are combined with a logical 'AND'. */
export type Asset_Tag_Counts_Bool_Exp = {
  _and?: InputMaybe<Array<Asset_Tag_Counts_Bool_Exp>>;
  _not?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
  _or?: InputMaybe<Array<Asset_Tag_Counts_Bool_Exp>>;
  asset_count?: InputMaybe<Int_Comparison_Exp>;
  tag?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type Asset_Tag_Counts_Max_Fields = {
  __typename?: 'asset_tag_counts_max_fields';
  asset_count?: Maybe<Scalars['Int']['output']>;
  tag?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Asset_Tag_Counts_Min_Fields = {
  __typename?: 'asset_tag_counts_min_fields';
  asset_count?: Maybe<Scalars['Int']['output']>;
  tag?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** Ordering options when selecting data from "asset_tag_counts". */
export type Asset_Tag_Counts_Order_By = {
  asset_count?: InputMaybe<Order_By>;
  tag?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
};

/** select columns of table "asset_tag_counts" */
export enum Asset_Tag_Counts_Select_Column {
  /** column name */
  AssetCount = 'asset_count',
  /** column name */
  Tag = 'tag',
  /** column name */
  Type = 'type'
}

/** aggregate stddev on columns */
export type Asset_Tag_Counts_Stddev_Fields = {
  __typename?: 'asset_tag_counts_stddev_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Asset_Tag_Counts_Stddev_Pop_Fields = {
  __typename?: 'asset_tag_counts_stddev_pop_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Asset_Tag_Counts_Stddev_Samp_Fields = {
  __typename?: 'asset_tag_counts_stddev_samp_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "asset_tag_counts" */
export type Asset_Tag_Counts_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Asset_Tag_Counts_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Asset_Tag_Counts_Stream_Cursor_Value_Input = {
  asset_count?: InputMaybe<Scalars['Int']['input']>;
  tag?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Asset_Tag_Counts_Sum_Fields = {
  __typename?: 'asset_tag_counts_sum_fields';
  asset_count?: Maybe<Scalars['Int']['output']>;
};

/** aggregate var_pop on columns */
export type Asset_Tag_Counts_Var_Pop_Fields = {
  __typename?: 'asset_tag_counts_var_pop_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Asset_Tag_Counts_Var_Samp_Fields = {
  __typename?: 'asset_tag_counts_var_samp_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Asset_Tag_Counts_Variance_Fields = {
  __typename?: 'asset_tag_counts_variance_fields';
  asset_count?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "asset_tags" */
export type Asset_Tags = {
  __typename?: 'asset_tags';
  asset_id?: Maybe<Scalars['uuid']['output']>;
  tag?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "asset_tags" */
export type Asset_Tags_Aggregate = {
  __typename?: 'asset_tags_aggregate';
  aggregate?: Maybe<Asset_Tags_Aggregate_Fields>;
  nodes: Array<Asset_Tags>;
};

export type Asset_Tags_Aggregate_Bool_Exp = {
  count?: InputMaybe<Asset_Tags_Aggregate_Bool_Exp_Count>;
};

export type Asset_Tags_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Asset_Tags_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "asset_tags" */
export type Asset_Tags_Aggregate_Fields = {
  __typename?: 'asset_tags_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Asset_Tags_Max_Fields>;
  min?: Maybe<Asset_Tags_Min_Fields>;
};


/** aggregate fields of "asset_tags" */
export type Asset_Tags_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "asset_tags" */
export type Asset_Tags_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Asset_Tags_Max_Order_By>;
  min?: InputMaybe<Asset_Tags_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "asset_tags". All fields are combined with a logical 'AND'. */
export type Asset_Tags_Bool_Exp = {
  _and?: InputMaybe<Array<Asset_Tags_Bool_Exp>>;
  _not?: InputMaybe<Asset_Tags_Bool_Exp>;
  _or?: InputMaybe<Array<Asset_Tags_Bool_Exp>>;
  asset_id?: InputMaybe<Uuid_Comparison_Exp>;
  tag?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type Asset_Tags_Max_Fields = {
  __typename?: 'asset_tags_max_fields';
  asset_id?: Maybe<Scalars['uuid']['output']>;
  tag?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "asset_tags" */
export type Asset_Tags_Max_Order_By = {
  asset_id?: InputMaybe<Order_By>;
  tag?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Asset_Tags_Min_Fields = {
  __typename?: 'asset_tags_min_fields';
  asset_id?: Maybe<Scalars['uuid']['output']>;
  tag?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "asset_tags" */
export type Asset_Tags_Min_Order_By = {
  asset_id?: InputMaybe<Order_By>;
  tag?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "asset_tags". */
export type Asset_Tags_Order_By = {
  asset_id?: InputMaybe<Order_By>;
  tag?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
};

/** select columns of table "asset_tags" */
export enum Asset_Tags_Select_Column {
  /** column name */
  AssetId = 'asset_id',
  /** column name */
  Tag = 'tag',
  /** column name */
  Type = 'type'
}

/** Streaming cursor of the table "asset_tags" */
export type Asset_Tags_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Asset_Tags_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Asset_Tags_Stream_Cursor_Value_Input = {
  asset_id?: InputMaybe<Scalars['uuid']['input']>;
  tag?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "assets" */
export type Assets = {
  __typename?: 'assets';
  created_at: Scalars['timestamptz']['output'];
  duration_sec?: Maybe<Scalars['numeric']['output']>;
  hidden_in_library: Scalars['Boolean']['output'];
  id: Scalars['uuid']['output'];
  last_used_at: Scalars['timestamptz']['output'];
  metadata?: Maybe<Scalars['jsonb']['output']>;
  /** An object relationship */
  pipeline_run?: Maybe<Pipeline_Runs>;
  pipeline_run_id?: Maybe<Scalars['uuid']['output']>;
  preview_frames?: Maybe<Array<Scalars['String']['output']>>;
  size_bytes: Scalars['bigint']['output'];
  /** An array relationship */
  tag_rows: Array<Asset_Tags>;
  /** An aggregate relationship */
  tag_rows_aggregate: Asset_Tags_Aggregate;
  tags: Array<Scalars['String']['output']>;
  thumbnail_url?: Maybe<Scalars['String']['output']>;
  type: Scalars['String']['output'];
  url: Scalars['String']['output'];
  /** An object relationship */
  user: Users;
};


/** columns and relationships of "assets" */
export type AssetsMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "assets" */
export type AssetsTag_RowsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tags_Order_By>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};


/** columns and relationships of "assets" */
export type AssetsTag_Rows_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tags_Order_By>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};

/** aggregated selection of "assets" */
export type Assets_Aggregate = {
  __typename?: 'assets_aggregate';
  aggregate?: Maybe<Assets_Aggregate_Fields>;
  nodes: Array<Assets>;
};

/** aggregate fields of "assets" */
export type Assets_Aggregate_Fields = {
  __typename?: 'assets_aggregate_fields';
  avg?: Maybe<Assets_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Assets_Max_Fields>;
  min?: Maybe<Assets_Min_Fields>;
  stddev?: Maybe<Assets_Stddev_Fields>;
  stddev_pop?: Maybe<Assets_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Assets_Stddev_Samp_Fields>;
  sum?: Maybe<Assets_Sum_Fields>;
  var_pop?: Maybe<Assets_Var_Pop_Fields>;
  var_samp?: Maybe<Assets_Var_Samp_Fields>;
  variance?: Maybe<Assets_Variance_Fields>;
};


/** aggregate fields of "assets" */
export type Assets_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Assets_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "assets" */
export type Assets_Aggregate_Order_By = {
  avg?: InputMaybe<Assets_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Assets_Max_Order_By>;
  min?: InputMaybe<Assets_Min_Order_By>;
  stddev?: InputMaybe<Assets_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Assets_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Assets_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Assets_Sum_Order_By>;
  var_pop?: InputMaybe<Assets_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Assets_Var_Samp_Order_By>;
  variance?: InputMaybe<Assets_Variance_Order_By>;
};

/** aggregate avg on columns */
export type Assets_Avg_Fields = {
  __typename?: 'assets_avg_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "assets" */
export type Assets_Avg_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "assets". All fields are combined with a logical 'AND'. */
export type Assets_Bool_Exp = {
  _and?: InputMaybe<Array<Assets_Bool_Exp>>;
  _not?: InputMaybe<Assets_Bool_Exp>;
  _or?: InputMaybe<Array<Assets_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  duration_sec?: InputMaybe<Numeric_Comparison_Exp>;
  hidden_in_library?: InputMaybe<Boolean_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  last_used_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  pipeline_run?: InputMaybe<Pipeline_Runs_Bool_Exp>;
  pipeline_run_id?: InputMaybe<Uuid_Comparison_Exp>;
  preview_frames?: InputMaybe<String_Array_Comparison_Exp>;
  size_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  tag_rows?: InputMaybe<Asset_Tags_Bool_Exp>;
  tag_rows_aggregate?: InputMaybe<Asset_Tags_Aggregate_Bool_Exp>;
  tags?: InputMaybe<String_Array_Comparison_Exp>;
  thumbnail_url?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
};

/** aggregate max on columns */
export type Assets_Max_Fields = {
  __typename?: 'assets_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  duration_sec?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_used_at?: Maybe<Scalars['timestamptz']['output']>;
  pipeline_run_id?: Maybe<Scalars['uuid']['output']>;
  preview_frames?: Maybe<Array<Scalars['String']['output']>>;
  size_bytes?: Maybe<Scalars['bigint']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  thumbnail_url?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "assets" */
export type Assets_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  duration_sec?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_used_at?: InputMaybe<Order_By>;
  pipeline_run_id?: InputMaybe<Order_By>;
  preview_frames?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
  tags?: InputMaybe<Order_By>;
  thumbnail_url?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Assets_Min_Fields = {
  __typename?: 'assets_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  duration_sec?: Maybe<Scalars['numeric']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_used_at?: Maybe<Scalars['timestamptz']['output']>;
  pipeline_run_id?: Maybe<Scalars['uuid']['output']>;
  preview_frames?: Maybe<Array<Scalars['String']['output']>>;
  size_bytes?: Maybe<Scalars['bigint']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  thumbnail_url?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "assets" */
export type Assets_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  duration_sec?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_used_at?: InputMaybe<Order_By>;
  pipeline_run_id?: InputMaybe<Order_By>;
  preview_frames?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
  tags?: InputMaybe<Order_By>;
  thumbnail_url?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "assets" */
export type Assets_Mutation_Response = {
  __typename?: 'assets_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Assets>;
};

/** Ordering options when selecting data from "assets". */
export type Assets_Order_By = {
  created_at?: InputMaybe<Order_By>;
  duration_sec?: InputMaybe<Order_By>;
  hidden_in_library?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_used_at?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  pipeline_run?: InputMaybe<Pipeline_Runs_Order_By>;
  pipeline_run_id?: InputMaybe<Order_By>;
  preview_frames?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
  tag_rows_aggregate?: InputMaybe<Asset_Tags_Aggregate_Order_By>;
  tags?: InputMaybe<Order_By>;
  thumbnail_url?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
};

/** primary key columns input for table: assets */
export type Assets_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "assets" */
export enum Assets_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  DurationSec = 'duration_sec',
  /** column name */
  HiddenInLibrary = 'hidden_in_library',
  /** column name */
  Id = 'id',
  /** column name */
  LastUsedAt = 'last_used_at',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  PipelineRunId = 'pipeline_run_id',
  /** column name */
  PreviewFrames = 'preview_frames',
  /** column name */
  SizeBytes = 'size_bytes',
  /** column name */
  Tags = 'tags',
  /** column name */
  ThumbnailUrl = 'thumbnail_url',
  /** column name */
  Type = 'type',
  /** column name */
  Url = 'url'
}

/** input type for updating data in table "assets" */
export type Assets_Set_Input = {
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** aggregate stddev on columns */
export type Assets_Stddev_Fields = {
  __typename?: 'assets_stddev_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "assets" */
export type Assets_Stddev_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Assets_Stddev_Pop_Fields = {
  __typename?: 'assets_stddev_pop_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "assets" */
export type Assets_Stddev_Pop_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Assets_Stddev_Samp_Fields = {
  __typename?: 'assets_stddev_samp_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "assets" */
export type Assets_Stddev_Samp_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "assets" */
export type Assets_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Assets_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Assets_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  duration_sec?: InputMaybe<Scalars['numeric']['input']>;
  hidden_in_library?: InputMaybe<Scalars['Boolean']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  last_used_at?: InputMaybe<Scalars['timestamptz']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  pipeline_run_id?: InputMaybe<Scalars['uuid']['input']>;
  preview_frames?: InputMaybe<Array<Scalars['String']['input']>>;
  size_bytes?: InputMaybe<Scalars['bigint']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  thumbnail_url?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Assets_Sum_Fields = {
  __typename?: 'assets_sum_fields';
  duration_sec?: Maybe<Scalars['numeric']['output']>;
  size_bytes?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "assets" */
export type Assets_Sum_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

export type Assets_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Assets_Set_Input>;
  /** filter the rows which have to be updated */
  where: Assets_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Assets_Var_Pop_Fields = {
  __typename?: 'assets_var_pop_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "assets" */
export type Assets_Var_Pop_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Assets_Var_Samp_Fields = {
  __typename?: 'assets_var_samp_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "assets" */
export type Assets_Var_Samp_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Assets_Variance_Fields = {
  __typename?: 'assets_variance_fields';
  duration_sec?: Maybe<Scalars['Float']['output']>;
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "assets" */
export type Assets_Variance_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
};

export type Assistant_Answer_Plan_Output = {
  __typename?: 'assistant_answer_plan_output';
  plan_message_id: Scalars['uuid']['output'];
  /** True when the host asked for the price again and it had gone up: nothing was started, and the plan holds the new figures for the next answer. */
  price_changed: Scalars['Boolean']['output'];
  /** The plan after the answer: declined, running, or pending when the price had gone up and nothing ran. */
  status: Scalars['String']['output'];
};

export type Assistant_Answer_Schedule_Output = {
  __typename?: 'assistant_answer_schedule_output';
  message_id: Scalars['uuid']['output'];
  schedule_id: Scalars['uuid']['output'];
  /** saved, declined, or stale (the task changed after this review was prepared). */
  status: Scalars['String']['output'];
};

export type Assistant_Cancel_Turn_Output = {
  __typename?: 'assistant_cancel_turn_output';
  success: Scalars['Boolean']['output'];
};

export type Assistant_Change_Step_Files_Output = {
  __typename?: 'assistant_change_step_files_output';
  plan_message_id: Scalars['uuid']['output'];
  /** The plan after the change: pending, still waiting for a yes. */
  status: Scalars['String']['output'];
};

export type Assistant_Change_Step_Model_Output = {
  __typename?: 'assistant_change_step_model_output';
  plan_message_id: Scalars['uuid']['output'];
  /** The plan after the model change: pending, still waiting for a yes. */
  status: Scalars['String']['output'];
};

export type Assistant_Edit_Checkpoint_Output = {
  __typename?: 'assistant_edit_checkpoint_output';
  plan_message_id: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
};

export type Assistant_Edit_Overage_Output = {
  __typename?: 'assistant_edit_overage_output';
  plan_message_id: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
};

/** columns and relationships of "assistant_memory" */
export type Assistant_Memory = {
  __typename?: 'assistant_memory';
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  source_message_id?: Maybe<Scalars['uuid']['output']>;
  text: Scalars['String']['output'];
};

/** aggregated selection of "assistant_memory" */
export type Assistant_Memory_Aggregate = {
  __typename?: 'assistant_memory_aggregate';
  aggregate?: Maybe<Assistant_Memory_Aggregate_Fields>;
  nodes: Array<Assistant_Memory>;
};

/** aggregate fields of "assistant_memory" */
export type Assistant_Memory_Aggregate_Fields = {
  __typename?: 'assistant_memory_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Assistant_Memory_Max_Fields>;
  min?: Maybe<Assistant_Memory_Min_Fields>;
};


/** aggregate fields of "assistant_memory" */
export type Assistant_Memory_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Assistant_Memory_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "assistant_memory". All fields are combined with a logical 'AND'. */
export type Assistant_Memory_Bool_Exp = {
  _and?: InputMaybe<Array<Assistant_Memory_Bool_Exp>>;
  _not?: InputMaybe<Assistant_Memory_Bool_Exp>;
  _or?: InputMaybe<Array<Assistant_Memory_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  source_message_id?: InputMaybe<Uuid_Comparison_Exp>;
  text?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type Assistant_Memory_Max_Fields = {
  __typename?: 'assistant_memory_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  source_message_id?: Maybe<Scalars['uuid']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Assistant_Memory_Min_Fields = {
  __typename?: 'assistant_memory_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  source_message_id?: Maybe<Scalars['uuid']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "assistant_memory" */
export type Assistant_Memory_Mutation_Response = {
  __typename?: 'assistant_memory_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Assistant_Memory>;
};

/** Ordering options when selecting data from "assistant_memory". */
export type Assistant_Memory_Order_By = {
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  source_message_id?: InputMaybe<Order_By>;
  text?: InputMaybe<Order_By>;
};

/** select columns of table "assistant_memory" */
export enum Assistant_Memory_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  SourceMessageId = 'source_message_id',
  /** column name */
  Text = 'text'
}

/** Streaming cursor of the table "assistant_memory" */
export type Assistant_Memory_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Assistant_Memory_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Assistant_Memory_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  source_message_id?: InputMaybe<Scalars['uuid']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
};

export type Assistant_Patch_Project_Output = {
  __typename?: 'assistant_patch_project_output';
  audio_only: Scalars['Boolean']['output'];
  project_id: Scalars['uuid']['output'];
  run_id: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
};

export type Assistant_Rollback_Project_Output = {
  __typename?: 'assistant_rollback_project_output';
  project_id: Scalars['uuid']['output'];
  run_id: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
  version: Scalars['Int']['output'];
};

export type Assistant_Save_Schedule_Output = {
  __typename?: 'assistant_save_schedule_output';
  id: Scalars['uuid']['output'];
  /** When the task is due next, in UTC; null while it is paused. */
  next_run_at?: Maybe<Scalars['String']['output']>;
  /** active, or paused (a task that was paused stays paused when it is changed). */
  status: Scalars['String']['output'];
};

/** columns and relationships of "assistant_schedules" */
export type Assistant_Schedules = {
  __typename?: 'assistant_schedules';
  asset_ids: Array<Scalars['uuid']['output']>;
  at_time: Scalars['String']['output'];
  cadence: Scalars['String']['output'];
  /** An object relationship */
  conversation?: Maybe<Conversations>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  last_run_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "assistant_schedule_last_status" */
  last_status?: Maybe<Scalars['String']['output']>;
  max_month_mc: Scalars['bigint']['output'];
  max_run_mc: Scalars['bigint']['output'];
  month_day?: Maybe<Scalars['smallint']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  next_run_at?: Maybe<Scalars['timestamptz']['output']>;
  paused_reason?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  task: Scalars['String']['output'];
  timezone: Scalars['String']['output'];
  title: Scalars['String']['output'];
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: Turns_Aggregate;
  updated_at: Scalars['timestamptz']['output'];
  /** An object relationship */
  user: Users;
  weekday?: Maybe<Scalars['smallint']['output']>;
};


/** columns and relationships of "assistant_schedules" */
export type Assistant_SchedulesTurnsArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


/** columns and relationships of "assistant_schedules" */
export type Assistant_SchedulesTurns_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};

/** aggregated selection of "assistant_schedules" */
export type Assistant_Schedules_Aggregate = {
  __typename?: 'assistant_schedules_aggregate';
  aggregate?: Maybe<Assistant_Schedules_Aggregate_Fields>;
  nodes: Array<Assistant_Schedules>;
};

/** aggregate fields of "assistant_schedules" */
export type Assistant_Schedules_Aggregate_Fields = {
  __typename?: 'assistant_schedules_aggregate_fields';
  avg?: Maybe<Assistant_Schedules_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Assistant_Schedules_Max_Fields>;
  min?: Maybe<Assistant_Schedules_Min_Fields>;
  stddev?: Maybe<Assistant_Schedules_Stddev_Fields>;
  stddev_pop?: Maybe<Assistant_Schedules_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Assistant_Schedules_Stddev_Samp_Fields>;
  sum?: Maybe<Assistant_Schedules_Sum_Fields>;
  var_pop?: Maybe<Assistant_Schedules_Var_Pop_Fields>;
  var_samp?: Maybe<Assistant_Schedules_Var_Samp_Fields>;
  variance?: Maybe<Assistant_Schedules_Variance_Fields>;
};


/** aggregate fields of "assistant_schedules" */
export type Assistant_Schedules_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Assistant_Schedules_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Assistant_Schedules_Avg_Fields = {
  __typename?: 'assistant_schedules_avg_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "assistant_schedules". All fields are combined with a logical 'AND'. */
export type Assistant_Schedules_Bool_Exp = {
  _and?: InputMaybe<Array<Assistant_Schedules_Bool_Exp>>;
  _not?: InputMaybe<Assistant_Schedules_Bool_Exp>;
  _or?: InputMaybe<Array<Assistant_Schedules_Bool_Exp>>;
  asset_ids?: InputMaybe<Uuid_Array_Comparison_Exp>;
  at_time?: InputMaybe<String_Comparison_Exp>;
  cadence?: InputMaybe<String_Comparison_Exp>;
  conversation?: InputMaybe<Conversations_Bool_Exp>;
  conversation_id?: InputMaybe<Uuid_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  last_run_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  last_status?: InputMaybe<String_Comparison_Exp>;
  max_month_mc?: InputMaybe<Bigint_Comparison_Exp>;
  max_run_mc?: InputMaybe<Bigint_Comparison_Exp>;
  month_day?: InputMaybe<Smallint_Comparison_Exp>;
  month_spent_mc?: InputMaybe<Bigint_Comparison_Exp>;
  next_run_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  paused_reason?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  task?: InputMaybe<String_Comparison_Exp>;
  timezone?: InputMaybe<String_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  turns?: InputMaybe<Turns_Bool_Exp>;
  turns_aggregate?: InputMaybe<Turns_Aggregate_Bool_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  weekday?: InputMaybe<Smallint_Comparison_Exp>;
};

/** aggregate max on columns */
export type Assistant_Schedules_Max_Fields = {
  __typename?: 'assistant_schedules_max_fields';
  asset_ids?: Maybe<Array<Scalars['uuid']['output']>>;
  at_time?: Maybe<Scalars['String']['output']>;
  cadence?: Maybe<Scalars['String']['output']>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_run_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "assistant_schedule_last_status" */
  last_status?: Maybe<Scalars['String']['output']>;
  max_month_mc?: Maybe<Scalars['bigint']['output']>;
  max_run_mc?: Maybe<Scalars['bigint']['output']>;
  month_day?: Maybe<Scalars['smallint']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  next_run_at?: Maybe<Scalars['timestamptz']['output']>;
  paused_reason?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  task?: Maybe<Scalars['String']['output']>;
  timezone?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  weekday?: Maybe<Scalars['smallint']['output']>;
};

/** aggregate min on columns */
export type Assistant_Schedules_Min_Fields = {
  __typename?: 'assistant_schedules_min_fields';
  asset_ids?: Maybe<Array<Scalars['uuid']['output']>>;
  at_time?: Maybe<Scalars['String']['output']>;
  cadence?: Maybe<Scalars['String']['output']>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_run_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "assistant_schedule_last_status" */
  last_status?: Maybe<Scalars['String']['output']>;
  max_month_mc?: Maybe<Scalars['bigint']['output']>;
  max_run_mc?: Maybe<Scalars['bigint']['output']>;
  month_day?: Maybe<Scalars['smallint']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  next_run_at?: Maybe<Scalars['timestamptz']['output']>;
  paused_reason?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  task?: Maybe<Scalars['String']['output']>;
  timezone?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
  weekday?: Maybe<Scalars['smallint']['output']>;
};

/** response of any mutation on the table "assistant_schedules" */
export type Assistant_Schedules_Mutation_Response = {
  __typename?: 'assistant_schedules_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Assistant_Schedules>;
};

/** Ordering options when selecting data from "assistant_schedules". */
export type Assistant_Schedules_Order_By = {
  asset_ids?: InputMaybe<Order_By>;
  at_time?: InputMaybe<Order_By>;
  cadence?: InputMaybe<Order_By>;
  conversation?: InputMaybe<Conversations_Order_By>;
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_run_at?: InputMaybe<Order_By>;
  last_status?: InputMaybe<Order_By>;
  max_month_mc?: InputMaybe<Order_By>;
  max_run_mc?: InputMaybe<Order_By>;
  month_day?: InputMaybe<Order_By>;
  month_spent_mc?: InputMaybe<Order_By>;
  next_run_at?: InputMaybe<Order_By>;
  paused_reason?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  task?: InputMaybe<Order_By>;
  timezone?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  turns_aggregate?: InputMaybe<Turns_Aggregate_Order_By>;
  updated_at?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  weekday?: InputMaybe<Order_By>;
};

/** primary key columns input for table: assistant_schedules */
export type Assistant_Schedules_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "assistant_schedules" */
export enum Assistant_Schedules_Select_Column {
  /** column name */
  AssetIds = 'asset_ids',
  /** column name */
  AtTime = 'at_time',
  /** column name */
  Cadence = 'cadence',
  /** column name */
  ConversationId = 'conversation_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  LastRunAt = 'last_run_at',
  /** column name */
  MaxMonthMc = 'max_month_mc',
  /** column name */
  MaxRunMc = 'max_run_mc',
  /** column name */
  MonthDay = 'month_day',
  /** column name */
  NextRunAt = 'next_run_at',
  /** column name */
  PausedReason = 'paused_reason',
  /** column name */
  Status = 'status',
  /** column name */
  Task = 'task',
  /** column name */
  Timezone = 'timezone',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Weekday = 'weekday'
}

/** input type for updating data in table "assistant_schedules" */
export type Assistant_Schedules_Set_Input = {
  next_run_at?: InputMaybe<Scalars['timestamptz']['input']>;
  paused_reason?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Assistant_Schedules_Stddev_Fields = {
  __typename?: 'assistant_schedules_stddev_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Assistant_Schedules_Stddev_Pop_Fields = {
  __typename?: 'assistant_schedules_stddev_pop_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Assistant_Schedules_Stddev_Samp_Fields = {
  __typename?: 'assistant_schedules_stddev_samp_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "assistant_schedules" */
export type Assistant_Schedules_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Assistant_Schedules_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Assistant_Schedules_Stream_Cursor_Value_Input = {
  asset_ids?: InputMaybe<Array<Scalars['uuid']['input']>>;
  at_time?: InputMaybe<Scalars['String']['input']>;
  cadence?: InputMaybe<Scalars['String']['input']>;
  conversation_id?: InputMaybe<Scalars['uuid']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  last_run_at?: InputMaybe<Scalars['timestamptz']['input']>;
  max_month_mc?: InputMaybe<Scalars['bigint']['input']>;
  max_run_mc?: InputMaybe<Scalars['bigint']['input']>;
  month_day?: InputMaybe<Scalars['smallint']['input']>;
  next_run_at?: InputMaybe<Scalars['timestamptz']['input']>;
  paused_reason?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  task?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  weekday?: InputMaybe<Scalars['smallint']['input']>;
};

/** aggregate sum on columns */
export type Assistant_Schedules_Sum_Fields = {
  __typename?: 'assistant_schedules_sum_fields';
  max_month_mc?: Maybe<Scalars['bigint']['output']>;
  max_run_mc?: Maybe<Scalars['bigint']['output']>;
  month_day?: Maybe<Scalars['smallint']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['smallint']['output']>;
};

export type Assistant_Schedules_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Assistant_Schedules_Set_Input>;
  /** filter the rows which have to be updated */
  where: Assistant_Schedules_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Assistant_Schedules_Var_Pop_Fields = {
  __typename?: 'assistant_schedules_var_pop_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Assistant_Schedules_Var_Samp_Fields = {
  __typename?: 'assistant_schedules_var_samp_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Assistant_Schedules_Variance_Fields = {
  __typename?: 'assistant_schedules_variance_fields';
  max_month_mc?: Maybe<Scalars['Float']['output']>;
  max_run_mc?: Maybe<Scalars['Float']['output']>;
  month_day?: Maybe<Scalars['Float']['output']>;
  /** A computed field, executes function "assistant_schedule_month_spent_mc" */
  month_spent_mc?: Maybe<Scalars['bigint']['output']>;
  weekday?: Maybe<Scalars['Float']['output']>;
};

export type Assistant_Send_Message_Output = {
  __typename?: 'assistant_send_message_output';
  conversation_id: Scalars['uuid']['output'];
  message_id: Scalars['uuid']['output'];
  turn_id: Scalars['uuid']['output'];
};

/** columns and relationships of "assistant_settings" */
export type Assistant_Settings = {
  __typename?: 'assistant_settings';
  memory_enabled: Scalars['Boolean']['output'];
  no_ask_mc: Scalars['bigint']['output'];
  plan_cap_mc: Scalars['bigint']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** Boolean expression to filter rows from the table "assistant_settings". All fields are combined with a logical 'AND'. */
export type Assistant_Settings_Bool_Exp = {
  _and?: InputMaybe<Array<Assistant_Settings_Bool_Exp>>;
  _not?: InputMaybe<Assistant_Settings_Bool_Exp>;
  _or?: InputMaybe<Array<Assistant_Settings_Bool_Exp>>;
  memory_enabled?: InputMaybe<Boolean_Comparison_Exp>;
  no_ask_mc?: InputMaybe<Bigint_Comparison_Exp>;
  plan_cap_mc?: InputMaybe<Bigint_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "assistant_settings" */
export enum Assistant_Settings_Constraint {
  /** unique or primary key constraint on columns "user_id" */
  AssistantSettingsPkey = 'assistant_settings_pkey'
}

/** input type for incrementing numeric columns in table "assistant_settings" */
export type Assistant_Settings_Inc_Input = {
  no_ask_mc?: InputMaybe<Scalars['bigint']['input']>;
  plan_cap_mc?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "assistant_settings" */
export type Assistant_Settings_Insert_Input = {
  memory_enabled?: InputMaybe<Scalars['Boolean']['input']>;
  no_ask_mc?: InputMaybe<Scalars['bigint']['input']>;
  plan_cap_mc?: InputMaybe<Scalars['bigint']['input']>;
};

/** response of any mutation on the table "assistant_settings" */
export type Assistant_Settings_Mutation_Response = {
  __typename?: 'assistant_settings_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Assistant_Settings>;
};

/** on_conflict condition type for table "assistant_settings" */
export type Assistant_Settings_On_Conflict = {
  constraint: Assistant_Settings_Constraint;
  update_columns?: Array<Assistant_Settings_Update_Column>;
  where?: InputMaybe<Assistant_Settings_Bool_Exp>;
};

/** Ordering options when selecting data from "assistant_settings". */
export type Assistant_Settings_Order_By = {
  memory_enabled?: InputMaybe<Order_By>;
  no_ask_mc?: InputMaybe<Order_By>;
  plan_cap_mc?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "assistant_settings" */
export enum Assistant_Settings_Select_Column {
  /** column name */
  MemoryEnabled = 'memory_enabled',
  /** column name */
  NoAskMc = 'no_ask_mc',
  /** column name */
  PlanCapMc = 'plan_cap_mc',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "assistant_settings" */
export type Assistant_Settings_Set_Input = {
  memory_enabled?: InputMaybe<Scalars['Boolean']['input']>;
  no_ask_mc?: InputMaybe<Scalars['bigint']['input']>;
  plan_cap_mc?: InputMaybe<Scalars['bigint']['input']>;
};

/** Streaming cursor of the table "assistant_settings" */
export type Assistant_Settings_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Assistant_Settings_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Assistant_Settings_Stream_Cursor_Value_Input = {
  memory_enabled?: InputMaybe<Scalars['Boolean']['input']>;
  no_ask_mc?: InputMaybe<Scalars['bigint']['input']>;
  plan_cap_mc?: InputMaybe<Scalars['bigint']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "assistant_settings" */
export enum Assistant_Settings_Update_Column {
  /** column name */
  MemoryEnabled = 'memory_enabled',
  /** column name */
  NoAskMc = 'no_ask_mc',
  /** column name */
  PlanCapMc = 'plan_cap_mc'
}

export type Assistant_Settings_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Assistant_Settings_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Assistant_Settings_Set_Input>;
  /** filter the rows which have to be updated */
  where: Assistant_Settings_Bool_Exp;
};

export type Assistant_Step_Model_Option = {
  __typename?: 'assistant_step_model_option';
  ceiling_mc: Scalars['Int']['output'];
  compatible: Scalars['Boolean']['output'];
  description?: Maybe<Scalars['String']['output']>;
  estimate_mc: Scalars['Int']['output'];
  incompatible_reason?: Maybe<Scalars['String']['output']>;
  is_auto: Scalars['Boolean']['output'];
  label: Scalars['String']['output'];
  may_refuse: Scalars['Boolean']['output'];
  over_plan_limit: Scalars['Boolean']['output'];
  partial: Scalars['Boolean']['output'];
  provider?: Maybe<Scalars['String']['output']>;
  routed_model?: Maybe<Scalars['String']['output']>;
  routed_model_label?: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
};

export type Assistant_Step_Models_Output = {
  __typename?: 'assistant_step_models_output';
  current_model: Scalars['String']['output'];
  group_size: Scalars['Int']['output'];
  options: Array<Assistant_Step_Model_Option>;
  pipeline: Scalars['String']['output'];
  plan_message_id: Scalars['uuid']['output'];
  routed_model?: Maybe<Scalars['String']['output']>;
  routed_model_label?: Maybe<Scalars['String']['output']>;
  step: Scalars['String']['output'];
};

export type Assistant_Stop_Plan_Output = {
  __typename?: 'assistant_stop_plan_output';
  /** The plan after the stop: stopped, or the status it had already reached. */
  status: Scalars['String']['output'];
};

export type Assistant_Transcribe_Output = {
  __typename?: 'assistant_transcribe_output';
  text: Scalars['String']['output'];
};

export type Auth_Flow = {
  __typename?: 'auth_flow';
  csrf_token: Scalars['String']['output'];
  id: Scalars['String']['output'];
};

export type Auth_Result = {
  __typename?: 'auth_result';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
  token?: Maybe<Scalars['String']['output']>;
};

/** Boolean expression to compare columns of type "bigint". All fields are combined with logical 'AND'. */
export type Bigint_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['bigint']['input']>;
  _gt?: InputMaybe<Scalars['bigint']['input']>;
  _gte?: InputMaybe<Scalars['bigint']['input']>;
  _in?: InputMaybe<Array<Scalars['bigint']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['bigint']['input']>;
  _lte?: InputMaybe<Scalars['bigint']['input']>;
  _neq?: InputMaybe<Scalars['bigint']['input']>;
  _nin?: InputMaybe<Array<Scalars['bigint']['input']>>;
};

export type Cancel_Account_Deletion_Output = {
  __typename?: 'cancel_account_deletion_output';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Cancel_Pipeline_Run_Output = {
  __typename?: 'cancel_pipeline_run_output';
  success: Scalars['Boolean']['output'];
};

export type Change_Avatar_Output = {
  __typename?: 'change_avatar_output';
  avatar_url: Scalars['String']['output'];
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Change_Name_Output = {
  __typename?: 'change_name_output';
  message: Scalars['String']['output'];
  name: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Change_Password_Output = {
  __typename?: 'change_password_output';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Confirm_Account_Deletion_Output = {
  __typename?: 'confirm_account_deletion_output';
  effective_at: Scalars['String']['output'];
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

/** columns and relationships of "content_restrictions" */
export type Content_Restrictions = {
  __typename?: 'content_restrictions';
  applies_to: Scalars['String']['output'];
  description: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

/** Boolean expression to filter rows from the table "content_restrictions". All fields are combined with a logical 'AND'. */
export type Content_Restrictions_Bool_Exp = {
  _and?: InputMaybe<Array<Content_Restrictions_Bool_Exp>>;
  _not?: InputMaybe<Content_Restrictions_Bool_Exp>;
  _or?: InputMaybe<Array<Content_Restrictions_Bool_Exp>>;
  applies_to?: InputMaybe<String_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
};

/** Ordering options when selecting data from "content_restrictions". */
export type Content_Restrictions_Order_By = {
  applies_to?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
};

/** select columns of table "content_restrictions" */
export enum Content_Restrictions_Select_Column {
  /** column name */
  AppliesTo = 'applies_to',
  /** column name */
  Description = 'description',
  /** column name */
  Slug = 'slug'
}

/** Streaming cursor of the table "content_restrictions" */
export type Content_Restrictions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Content_Restrictions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Content_Restrictions_Stream_Cursor_Value_Input = {
  applies_to?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "conversations" */
export type Conversations = {
  __typename?: 'conversations';
  archived_at?: Maybe<Scalars['timestamptz']['output']>;
  created_at: Scalars['timestamptz']['output'];
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
  id: Scalars['uuid']['output'];
  last_line: Scalars['String']['output'];
  last_message_at: Scalars['timestamptz']['output'];
  last_seen_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An array relationship */
  messages: Array<Messages>;
  /** An aggregate relationship */
  messages_aggregate: Messages_Aggregate;
  /** A computed field, executes function "conversation_waiting" */
  status?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: Turns_Aggregate;
  updated_at: Scalars['timestamptz']['output'];
};


/** columns and relationships of "conversations" */
export type ConversationsMessagesArgs = {
  distinct_on?: InputMaybe<Array<Messages_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Messages_Order_By>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


/** columns and relationships of "conversations" */
export type ConversationsMessages_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Messages_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Messages_Order_By>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


/** columns and relationships of "conversations" */
export type ConversationsTurnsArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


/** columns and relationships of "conversations" */
export type ConversationsTurns_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};

/** aggregated selection of "conversations" */
export type Conversations_Aggregate = {
  __typename?: 'conversations_aggregate';
  aggregate?: Maybe<Conversations_Aggregate_Fields>;
  nodes: Array<Conversations>;
};

/** aggregate fields of "conversations" */
export type Conversations_Aggregate_Fields = {
  __typename?: 'conversations_aggregate_fields';
  avg?: Maybe<Conversations_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Conversations_Max_Fields>;
  min?: Maybe<Conversations_Min_Fields>;
  stddev?: Maybe<Conversations_Stddev_Fields>;
  stddev_pop?: Maybe<Conversations_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Conversations_Stddev_Samp_Fields>;
  sum?: Maybe<Conversations_Sum_Fields>;
  var_pop?: Maybe<Conversations_Var_Pop_Fields>;
  var_samp?: Maybe<Conversations_Var_Samp_Fields>;
  variance?: Maybe<Conversations_Variance_Fields>;
};


/** aggregate fields of "conversations" */
export type Conversations_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Conversations_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Conversations_Avg_Fields = {
  __typename?: 'conversations_avg_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** Boolean expression to filter rows from the table "conversations". All fields are combined with a logical 'AND'. */
export type Conversations_Bool_Exp = {
  _and?: InputMaybe<Array<Conversations_Bool_Exp>>;
  _not?: InputMaybe<Conversations_Bool_Exp>;
  _or?: InputMaybe<Array<Conversations_Bool_Exp>>;
  archived_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  credits_mc?: InputMaybe<Bigint_Comparison_Exp>;
  files?: InputMaybe<Bigint_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  last_line?: InputMaybe<String_Comparison_Exp>;
  last_message_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  last_seen_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  messages?: InputMaybe<Messages_Bool_Exp>;
  messages_aggregate?: InputMaybe<Messages_Aggregate_Bool_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  turns?: InputMaybe<Turns_Bool_Exp>;
  turns_aggregate?: InputMaybe<Turns_Aggregate_Bool_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** aggregate max on columns */
export type Conversations_Max_Fields = {
  __typename?: 'conversations_max_fields';
  archived_at?: Maybe<Scalars['timestamptz']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_line?: Maybe<Scalars['String']['output']>;
  last_message_at?: Maybe<Scalars['timestamptz']['output']>;
  last_seen_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "conversation_waiting" */
  status?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Conversations_Min_Fields = {
  __typename?: 'conversations_min_fields';
  archived_at?: Maybe<Scalars['timestamptz']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_line?: Maybe<Scalars['String']['output']>;
  last_message_at?: Maybe<Scalars['timestamptz']['output']>;
  last_seen_at?: Maybe<Scalars['timestamptz']['output']>;
  /** A computed field, executes function "conversation_waiting" */
  status?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "conversations" */
export type Conversations_Mutation_Response = {
  __typename?: 'conversations_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Conversations>;
};

/** Ordering options when selecting data from "conversations". */
export type Conversations_Order_By = {
  archived_at?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  files?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_line?: InputMaybe<Order_By>;
  last_message_at?: InputMaybe<Order_By>;
  last_seen_at?: InputMaybe<Order_By>;
  messages_aggregate?: InputMaybe<Messages_Aggregate_Order_By>;
  status?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  turns_aggregate?: InputMaybe<Turns_Aggregate_Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: conversations */
export type Conversations_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "conversations" */
export enum Conversations_Select_Column {
  /** column name */
  ArchivedAt = 'archived_at',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  LastLine = 'last_line',
  /** column name */
  LastMessageAt = 'last_message_at',
  /** column name */
  LastSeenAt = 'last_seen_at',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "conversations" */
export type Conversations_Set_Input = {
  archived_at?: InputMaybe<Scalars['timestamptz']['input']>;
  last_seen_at?: InputMaybe<Scalars['timestamptz']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Conversations_Stddev_Fields = {
  __typename?: 'conversations_stddev_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate stddev_pop on columns */
export type Conversations_Stddev_Pop_Fields = {
  __typename?: 'conversations_stddev_pop_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate stddev_samp on columns */
export type Conversations_Stddev_Samp_Fields = {
  __typename?: 'conversations_stddev_samp_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** Streaming cursor of the table "conversations" */
export type Conversations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Conversations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Conversations_Stream_Cursor_Value_Input = {
  archived_at?: InputMaybe<Scalars['timestamptz']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  last_line?: InputMaybe<Scalars['String']['input']>;
  last_message_at?: InputMaybe<Scalars['timestamptz']['input']>;
  last_seen_at?: InputMaybe<Scalars['timestamptz']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Conversations_Sum_Fields = {
  __typename?: 'conversations_sum_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

export type Conversations_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Conversations_Set_Input>;
  /** filter the rows which have to be updated */
  where: Conversations_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Conversations_Var_Pop_Fields = {
  __typename?: 'conversations_var_pop_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate var_samp on columns */
export type Conversations_Var_Samp_Fields = {
  __typename?: 'conversations_var_samp_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate variance on columns */
export type Conversations_Variance_Fields = {
  __typename?: 'conversations_variance_fields';
  /** A computed field, executes function "conversation_credits_mc" */
  credits_mc?: Maybe<Scalars['bigint']['output']>;
  /** A computed field, executes function "conversation_files_count" */
  files?: Maybe<Scalars['bigint']['output']>;
};

/** columns and relationships of "countries" */
export type Countries = {
  __typename?: 'countries';
  code: Scalars['String']['output'];
  currency?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
};

/** Boolean expression to filter rows from the table "countries". All fields are combined with a logical 'AND'. */
export type Countries_Bool_Exp = {
  _and?: InputMaybe<Array<Countries_Bool_Exp>>;
  _not?: InputMaybe<Countries_Bool_Exp>;
  _or?: InputMaybe<Array<Countries_Bool_Exp>>;
  code?: InputMaybe<String_Comparison_Exp>;
  currency?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
};

/** Ordering options when selecting data from "countries". */
export type Countries_Order_By = {
  code?: InputMaybe<Order_By>;
  currency?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
};

/** select columns of table "countries" */
export enum Countries_Select_Column {
  /** column name */
  Code = 'code',
  /** column name */
  Currency = 'currency',
  /** column name */
  Name = 'name'
}

/** Streaming cursor of the table "countries" */
export type Countries_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Countries_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Countries_Stream_Cursor_Value_Input = {
  code?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type Create_Asset_Output = {
  __typename?: 'create_asset_output';
  created_at: Scalars['String']['output'];
  id: Scalars['String']['output'];
  tags: Array<Scalars['String']['output']>;
  type: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type Create_Auth_Handoff_Code_Output = {
  __typename?: 'create_auth_handoff_code_output';
  code: Scalars['String']['output'];
  expires_at: Scalars['String']['output'];
};

export type Create_Personal_Access_Token_Output = {
  __typename?: 'create_personal_access_token_output';
  expires_at: Scalars['String']['output'];
  id: Scalars['String']['output'];
  jti: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
  token: Scalars['String']['output'];
};

export type Credit_Balance_Output = {
  __typename?: 'credit_balance_output';
  available: Scalars['Int']['output'];
  balance: Scalars['Int']['output'];
  reserved: Scalars['Int']['output'];
};

/** columns and relationships of "credit_grants" */
export type Credit_Grants = {
  __typename?: 'credit_grants';
  created_at: Scalars['timestamptz']['output'];
  expires_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  original_mc: Scalars['bigint']['output'];
  remaining_mc: Scalars['bigint']['output'];
  source: Scalars['String']['output'];
  status: Scalars['String']['output'];
  /** An object relationship */
  user: Users;
};

/** Boolean expression to filter rows from the table "credit_grants". All fields are combined with a logical 'AND'. */
export type Credit_Grants_Bool_Exp = {
  _and?: InputMaybe<Array<Credit_Grants_Bool_Exp>>;
  _not?: InputMaybe<Credit_Grants_Bool_Exp>;
  _or?: InputMaybe<Array<Credit_Grants_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  expires_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  original_mc?: InputMaybe<Bigint_Comparison_Exp>;
  remaining_mc?: InputMaybe<Bigint_Comparison_Exp>;
  source?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
};

/** Ordering options when selecting data from "credit_grants". */
export type Credit_Grants_Order_By = {
  created_at?: InputMaybe<Order_By>;
  expires_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  original_mc?: InputMaybe<Order_By>;
  remaining_mc?: InputMaybe<Order_By>;
  source?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
};

/** select columns of table "credit_grants" */
export enum Credit_Grants_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExpiresAt = 'expires_at',
  /** column name */
  Id = 'id',
  /** column name */
  OriginalMc = 'original_mc',
  /** column name */
  RemainingMc = 'remaining_mc',
  /** column name */
  Source = 'source',
  /** column name */
  Status = 'status'
}

/** Streaming cursor of the table "credit_grants" */
export type Credit_Grants_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Credit_Grants_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Credit_Grants_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  expires_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  original_mc?: InputMaybe<Scalars['bigint']['input']>;
  remaining_mc?: InputMaybe<Scalars['bigint']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type Credit_History_Entry = {
  __typename?: 'credit_history_entry';
  amount: Scalars['Int']['output'];
  conversation_id?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['String']['output'];
  description: Scalars['String']['output'];
  pipeline_name?: Maybe<Scalars['String']['output']>;
  pipeline_run_id?: Maybe<Scalars['String']['output']>;
  pipeline_slug?: Maybe<Scalars['String']['output']>;
  reservation_mc?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  type: Scalars['String']['output'];
};

/** columns and relationships of "credit_pack_translations" */
export type Credit_Pack_Translations = {
  __typename?: 'credit_pack_translations';
  credit_pack_id: Scalars['uuid']['output'];
  locale: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['timestamptz']['output'];
};

/** order by aggregate values of table "credit_pack_translations" */
export type Credit_Pack_Translations_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Credit_Pack_Translations_Max_Order_By>;
  min?: InputMaybe<Credit_Pack_Translations_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "credit_pack_translations". All fields are combined with a logical 'AND'. */
export type Credit_Pack_Translations_Bool_Exp = {
  _and?: InputMaybe<Array<Credit_Pack_Translations_Bool_Exp>>;
  _not?: InputMaybe<Credit_Pack_Translations_Bool_Exp>;
  _or?: InputMaybe<Array<Credit_Pack_Translations_Bool_Exp>>;
  credit_pack_id?: InputMaybe<Uuid_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** order by max() on columns of table "credit_pack_translations" */
export type Credit_Pack_Translations_Max_Order_By = {
  credit_pack_id?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "credit_pack_translations" */
export type Credit_Pack_Translations_Min_Order_By = {
  credit_pack_id?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "credit_pack_translations". */
export type Credit_Pack_Translations_Order_By = {
  credit_pack_id?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "credit_pack_translations" */
export enum Credit_Pack_Translations_Select_Column {
  /** column name */
  CreditPackId = 'credit_pack_id',
  /** column name */
  Locale = 'locale',
  /** column name */
  Name = 'name',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** Streaming cursor of the table "credit_pack_translations" */
export type Credit_Pack_Translations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Credit_Pack_Translations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Credit_Pack_Translations_Stream_Cursor_Value_Input = {
  credit_pack_id?: InputMaybe<Scalars['uuid']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** columns and relationships of "credit_pack_versions" */
export type Credit_Pack_Versions = {
  __typename?: 'credit_pack_versions';
  created_at: Scalars['timestamptz']['output'];
  /** An object relationship */
  credit_pack: Credit_Packs;
  credit_pack_id: Scalars['uuid']['output'];
  credits: Scalars['Int']['output'];
  deprecated_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  is_current: Scalars['Boolean']['output'];
  price_cents: Scalars['Int']['output'];
  version: Scalars['Int']['output'];
};

/** order by aggregate values of table "credit_pack_versions" */
export type Credit_Pack_Versions_Aggregate_Order_By = {
  avg?: InputMaybe<Credit_Pack_Versions_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Credit_Pack_Versions_Max_Order_By>;
  min?: InputMaybe<Credit_Pack_Versions_Min_Order_By>;
  stddev?: InputMaybe<Credit_Pack_Versions_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Credit_Pack_Versions_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Credit_Pack_Versions_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Credit_Pack_Versions_Sum_Order_By>;
  var_pop?: InputMaybe<Credit_Pack_Versions_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Credit_Pack_Versions_Var_Samp_Order_By>;
  variance?: InputMaybe<Credit_Pack_Versions_Variance_Order_By>;
};

/** order by avg() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Avg_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "credit_pack_versions". All fields are combined with a logical 'AND'. */
export type Credit_Pack_Versions_Bool_Exp = {
  _and?: InputMaybe<Array<Credit_Pack_Versions_Bool_Exp>>;
  _not?: InputMaybe<Credit_Pack_Versions_Bool_Exp>;
  _or?: InputMaybe<Array<Credit_Pack_Versions_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  credit_pack?: InputMaybe<Credit_Packs_Bool_Exp>;
  credit_pack_id?: InputMaybe<Uuid_Comparison_Exp>;
  credits?: InputMaybe<Int_Comparison_Exp>;
  deprecated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  is_current?: InputMaybe<Boolean_Comparison_Exp>;
  price_cents?: InputMaybe<Int_Comparison_Exp>;
  version?: InputMaybe<Int_Comparison_Exp>;
};

/** order by max() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Max_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credit_pack_id?: InputMaybe<Order_By>;
  credits?: InputMaybe<Order_By>;
  deprecated_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Min_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credit_pack_id?: InputMaybe<Order_By>;
  credits?: InputMaybe<Order_By>;
  deprecated_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "credit_pack_versions". */
export type Credit_Pack_Versions_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credit_pack?: InputMaybe<Credit_Packs_Order_By>;
  credit_pack_id?: InputMaybe<Order_By>;
  credits?: InputMaybe<Order_By>;
  deprecated_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  is_current?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** select columns of table "credit_pack_versions" */
export enum Credit_Pack_Versions_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  CreditPackId = 'credit_pack_id',
  /** column name */
  Credits = 'credits',
  /** column name */
  DeprecatedAt = 'deprecated_at',
  /** column name */
  Id = 'id',
  /** column name */
  IsCurrent = 'is_current',
  /** column name */
  PriceCents = 'price_cents',
  /** column name */
  Version = 'version'
}

/** order by stddev() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Stddev_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** order by stddev_pop() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Stddev_Pop_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** order by stddev_samp() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Stddev_Samp_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "credit_pack_versions" */
export type Credit_Pack_Versions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Credit_Pack_Versions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Credit_Pack_Versions_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credit_pack_id?: InputMaybe<Scalars['uuid']['input']>;
  credits?: InputMaybe<Scalars['Int']['input']>;
  deprecated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  is_current?: InputMaybe<Scalars['Boolean']['input']>;
  price_cents?: InputMaybe<Scalars['Int']['input']>;
  version?: InputMaybe<Scalars['Int']['input']>;
};

/** order by sum() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Sum_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** order by var_pop() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Var_Pop_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** order by var_samp() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Var_Samp_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** order by variance() on columns of table "credit_pack_versions" */
export type Credit_Pack_Versions_Variance_Order_By = {
  credits?: InputMaybe<Order_By>;
  price_cents?: InputMaybe<Order_By>;
  version?: InputMaybe<Order_By>;
};

/** columns and relationships of "credit_packs" */
export type Credit_Packs = {
  __typename?: 'credit_packs';
  id: Scalars['uuid']['output'];
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
  /** An array relationship */
  translations: Array<Credit_Pack_Translations>;
  /** An array relationship */
  versions: Array<Credit_Pack_Versions>;
};


/** columns and relationships of "credit_packs" */
export type Credit_PacksTranslationsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Pack_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Pack_Translations_Order_By>>;
  where?: InputMaybe<Credit_Pack_Translations_Bool_Exp>;
};


/** columns and relationships of "credit_packs" */
export type Credit_PacksVersionsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Pack_Versions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Pack_Versions_Order_By>>;
  where?: InputMaybe<Credit_Pack_Versions_Bool_Exp>;
};

/** Boolean expression to filter rows from the table "credit_packs". All fields are combined with a logical 'AND'. */
export type Credit_Packs_Bool_Exp = {
  _and?: InputMaybe<Array<Credit_Packs_Bool_Exp>>;
  _not?: InputMaybe<Credit_Packs_Bool_Exp>;
  _or?: InputMaybe<Array<Credit_Packs_Bool_Exp>>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
  translations?: InputMaybe<Credit_Pack_Translations_Bool_Exp>;
  versions?: InputMaybe<Credit_Pack_Versions_Bool_Exp>;
};

/** Ordering options when selecting data from "credit_packs". */
export type Credit_Packs_Order_By = {
  id?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
  translations_aggregate?: InputMaybe<Credit_Pack_Translations_Aggregate_Order_By>;
  versions_aggregate?: InputMaybe<Credit_Pack_Versions_Aggregate_Order_By>;
};

/** select columns of table "credit_packs" */
export enum Credit_Packs_Select_Column {
  /** column name */
  Id = 'id',
  /** column name */
  Name = 'name',
  /** column name */
  Slug = 'slug',
  /** column name */
  SortOrder = 'sort_order'
}

/** Streaming cursor of the table "credit_packs" */
export type Credit_Packs_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Credit_Packs_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Credit_Packs_Stream_Cursor_Value_Input = {
  id?: InputMaybe<Scalars['uuid']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** columns and relationships of "crypto_payment_currencies" */
export type Crypto_Payment_Currencies = {
  __typename?: 'crypto_payment_currencies';
  asset: Scalars['String']['output'];
  currency_id: Scalars['String']['output'];
  decimals: Scalars['Int']['output'];
  enabled: Scalars['Boolean']['output'];
  label: Scalars['String']['output'];
  min_usdt: Scalars['numeric']['output'];
  network: Scalars['String']['output'];
  provider: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
};

/** Boolean expression to filter rows from the table "crypto_payment_currencies". All fields are combined with a logical 'AND'. */
export type Crypto_Payment_Currencies_Bool_Exp = {
  _and?: InputMaybe<Array<Crypto_Payment_Currencies_Bool_Exp>>;
  _not?: InputMaybe<Crypto_Payment_Currencies_Bool_Exp>;
  _or?: InputMaybe<Array<Crypto_Payment_Currencies_Bool_Exp>>;
  asset?: InputMaybe<String_Comparison_Exp>;
  currency_id?: InputMaybe<String_Comparison_Exp>;
  decimals?: InputMaybe<Int_Comparison_Exp>;
  enabled?: InputMaybe<Boolean_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  min_usdt?: InputMaybe<Numeric_Comparison_Exp>;
  network?: InputMaybe<String_Comparison_Exp>;
  provider?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
};

/** Ordering options when selecting data from "crypto_payment_currencies". */
export type Crypto_Payment_Currencies_Order_By = {
  asset?: InputMaybe<Order_By>;
  currency_id?: InputMaybe<Order_By>;
  decimals?: InputMaybe<Order_By>;
  enabled?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  min_usdt?: InputMaybe<Order_By>;
  network?: InputMaybe<Order_By>;
  provider?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** select columns of table "crypto_payment_currencies" */
export enum Crypto_Payment_Currencies_Select_Column {
  /** column name */
  Asset = 'asset',
  /** column name */
  CurrencyId = 'currency_id',
  /** column name */
  Decimals = 'decimals',
  /** column name */
  Enabled = 'enabled',
  /** column name */
  Label = 'label',
  /** column name */
  MinUsdt = 'min_usdt',
  /** column name */
  Network = 'network',
  /** column name */
  Provider = 'provider',
  /** column name */
  SortOrder = 'sort_order'
}

/** Streaming cursor of the table "crypto_payment_currencies" */
export type Crypto_Payment_Currencies_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Crypto_Payment_Currencies_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Crypto_Payment_Currencies_Stream_Cursor_Value_Input = {
  asset?: InputMaybe<Scalars['String']['input']>;
  currency_id?: InputMaybe<Scalars['String']['input']>;
  decimals?: InputMaybe<Scalars['Int']['input']>;
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  min_usdt?: InputMaybe<Scalars['numeric']['input']>;
  network?: InputMaybe<Scalars['String']['input']>;
  provider?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

export type Current_User_Output = {
  __typename?: 'current_user_output';
  avatar_url?: Maybe<Scalars['String']['output']>;
  deletion_effective_at?: Maybe<Scalars['String']['output']>;
  deletion_scheduled_at?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  email_verified: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

/** ordering argument of a cursor */
export enum Cursor_Ordering {
  /** ascending ordering of the cursor */
  Asc = 'ASC',
  /** descending ordering of the cursor */
  Desc = 'DESC'
}

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
export type Date_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['date']['input']>;
  _gt?: InputMaybe<Scalars['date']['input']>;
  _gte?: InputMaybe<Scalars['date']['input']>;
  _in?: InputMaybe<Array<Scalars['date']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['date']['input']>;
  _lte?: InputMaybe<Scalars['date']['input']>;
  _neq?: InputMaybe<Scalars['date']['input']>;
  _nin?: InputMaybe<Array<Scalars['date']['input']>>;
};

export type Delete_Asset_Output = {
  __typename?: 'delete_asset_output';
  success: Scalars['Boolean']['output'];
};

/** columns and relationships of "dispatch_blocks" */
export type Dispatch_Blocks = {
  __typename?: 'dispatch_blocks';
  created_at: Scalars['timestamptz']['output'];
  /** An object relationship */
  created_by_user?: Maybe<Users>;
  id: Scalars['uuid']['output'];
  /** An object relationship */
  pipeline?: Maybe<Pipelines>;
  pipeline_slug?: Maybe<Scalars['String']['output']>;
  reason: Scalars['String']['output'];
  /** An object relationship */
  user?: Maybe<Users>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** Boolean expression to filter rows from the table "dispatch_blocks". All fields are combined with a logical 'AND'. */
export type Dispatch_Blocks_Bool_Exp = {
  _and?: InputMaybe<Array<Dispatch_Blocks_Bool_Exp>>;
  _not?: InputMaybe<Dispatch_Blocks_Bool_Exp>;
  _or?: InputMaybe<Array<Dispatch_Blocks_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  created_by_user?: InputMaybe<Users_Bool_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_slug?: InputMaybe<String_Comparison_Exp>;
  reason?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** Ordering options when selecting data from "dispatch_blocks". */
export type Dispatch_Blocks_Order_By = {
  created_at?: InputMaybe<Order_By>;
  created_by_user?: InputMaybe<Users_Order_By>;
  id?: InputMaybe<Order_By>;
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  reason?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** select columns of table "dispatch_blocks" */
export enum Dispatch_Blocks_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  PipelineSlug = 'pipeline_slug',
  /** column name */
  Reason = 'reason',
  /** column name */
  UserId = 'user_id'
}

/** Streaming cursor of the table "dispatch_blocks" */
export type Dispatch_Blocks_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Dispatch_Blocks_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Dispatch_Blocks_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  pipeline_slug?: InputMaybe<Scalars['String']['input']>;
  reason?: InputMaybe<Scalars['String']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

export type Ensure_Affiliate_Output = {
  __typename?: 'ensure_affiliate_output';
  affiliate_id: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Estimate_Pipeline_Cost_Output = {
  __typename?: 'estimate_pipeline_cost_output';
  /** Set for a run that holds its credits step by step instead of all at once: the most the run can hold in total. reservation_mc is then what it holds to start, and estimated_mc what a whole run usually costs. Such a run stops when the credits run out and keeps what it finished. */
  ceiling_mc?: Maybe<Scalars['Int']['output']>;
  /** True when estimated_mc is what a run usually costs and not a full quote: a run that needs more work costs more. reservation_mc is the most the run can cost. */
  estimate_is_partial: Scalars['Boolean']['output'];
  estimated_mc: Scalars['Int']['output'];
  incompatible_models?: Maybe<Scalars['jsonb']['output']>;
  is_metered: Scalars['Boolean']['output'];
  /** True when the price goes by the length of the input file and that length is not known: the input names no file, or one that is not in your library. The figures are then those of the longest file the pipeline takes. */
  length_unknown: Scalars['Boolean']['output'];
  model_input_schema?: Maybe<Scalars['jsonb']['output']>;
  pipeline_slug: Scalars['String']['output'];
  reservation_mc: Scalars['Int']['output'];
  routed_model?: Maybe<Scalars['String']['output']>;
  routed_reason_code?: Maybe<Scalars['String']['output']>;
  routed_reason_params?: Maybe<Scalars['jsonb']['output']>;
};

export type Exchange_Auth_Handoff_Code_Output = {
  __typename?: 'exchange_auth_handoff_code_output';
  expires_at: Scalars['String']['output'];
  token: Scalars['String']['output'];
};

/** columns and relationships of "executions_visibility" */
export type Executions_Visibility = {
  __typename?: 'executions_visibility';
  close_time?: Maybe<Scalars['timestamp']['output']>;
  run_id: Scalars['bpchar']['output'];
  start_time: Scalars['timestamp']['output'];
  status: Scalars['Int']['output'];
  task_queue: Scalars['String']['output'];
  workflow_id: Scalars['String']['output'];
  workflow_type_name: Scalars['String']['output'];
};

/** columns and relationships of "fx_rates" */
export type Fx_Rates = {
  __typename?: 'fx_rates';
  currency: Scalars['String']['output'];
  rate: Scalars['numeric']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** Boolean expression to filter rows from the table "fx_rates". All fields are combined with a logical 'AND'. */
export type Fx_Rates_Bool_Exp = {
  _and?: InputMaybe<Array<Fx_Rates_Bool_Exp>>;
  _not?: InputMaybe<Fx_Rates_Bool_Exp>;
  _or?: InputMaybe<Array<Fx_Rates_Bool_Exp>>;
  currency?: InputMaybe<String_Comparison_Exp>;
  rate?: InputMaybe<Numeric_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** Ordering options when selecting data from "fx_rates". */
export type Fx_Rates_Order_By = {
  currency?: InputMaybe<Order_By>;
  rate?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "fx_rates" */
export enum Fx_Rates_Select_Column {
  /** column name */
  Currency = 'currency',
  /** column name */
  Rate = 'rate',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** Streaming cursor of the table "fx_rates" */
export type Fx_Rates_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Fx_Rates_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Fx_Rates_Stream_Cursor_Value_Input = {
  currency?: InputMaybe<Scalars['String']['input']>;
  rate?: InputMaybe<Scalars['numeric']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

export type Get_My_Referrals_Output = {
  __typename?: 'get_my_referrals_output';
  /** Referred people who have bought credits. */
  active_referrals: Scalars['Int']['output'];
  referrals: Array<Referral_Entry>;
  total_commission_cents: Scalars['Int']['output'];
  total_referrals: Scalars['Int']['output'];
};

export type Import_Media_Output = {
  __typename?: 'import_media_output';
  import_id: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type Improve_Prompt_Output = {
  __typename?: 'improve_prompt_output';
  text: Scalars['String']['output'];
};

export type Jsonb_Cast_Exp = {
  String?: InputMaybe<String_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type Jsonb_Comparison_Exp = {
  _cast?: InputMaybe<Jsonb_Cast_Exp>;
  /** is the column contained in the given json value */
  _contained_in?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the column contain the given json value at the top level */
  _contains?: InputMaybe<Scalars['jsonb']['input']>;
  _eq?: InputMaybe<Scalars['jsonb']['input']>;
  _gt?: InputMaybe<Scalars['jsonb']['input']>;
  _gte?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the string exist as a top-level key in the column */
  _has_key?: InputMaybe<Scalars['String']['input']>;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: InputMaybe<Array<Scalars['String']['input']>>;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['jsonb']['input']>;
  _lte?: InputMaybe<Scalars['jsonb']['input']>;
  _neq?: InputMaybe<Scalars['jsonb']['input']>;
  _nin?: InputMaybe<Array<Scalars['jsonb']['input']>>;
};

/** columns and relationships of "locales" */
export type Locales = {
  __typename?: 'locales';
  code: Scalars['String']['output'];
  dir: Scalars['String']['output'];
  label: Scalars['String']['output'];
  native_name: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
};

/** Boolean expression to filter rows from the table "locales". All fields are combined with a logical 'AND'. */
export type Locales_Bool_Exp = {
  _and?: InputMaybe<Array<Locales_Bool_Exp>>;
  _not?: InputMaybe<Locales_Bool_Exp>;
  _or?: InputMaybe<Array<Locales_Bool_Exp>>;
  code?: InputMaybe<String_Comparison_Exp>;
  dir?: InputMaybe<String_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  native_name?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
};

/** Ordering options when selecting data from "locales". */
export type Locales_Order_By = {
  code?: InputMaybe<Order_By>;
  dir?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  native_name?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** select columns of table "locales" */
export enum Locales_Select_Column {
  /** column name */
  Code = 'code',
  /** column name */
  Dir = 'dir',
  /** column name */
  Label = 'label',
  /** column name */
  NativeName = 'native_name',
  /** column name */
  SortOrder = 'sort_order'
}

/** Streaming cursor of the table "locales" */
export type Locales_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Locales_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Locales_Stream_Cursor_Value_Input = {
  code?: InputMaybe<Scalars['String']['input']>;
  dir?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  native_name?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** columns and relationships of "localized_product_prices" */
export type Localized_Product_Prices = {
  __typename?: 'localized_product_prices';
  converted_price?: Maybe<Scalars['numeric']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  currency?: Maybe<Scalars['String']['output']>;
  product_kind?: Maybe<Scalars['String']['output']>;
  product_slug?: Maybe<Scalars['String']['output']>;
  usd_price_cents?: Maybe<Scalars['Int']['output']>;
};

/** Boolean expression to filter rows from the table "localized_product_prices". All fields are combined with a logical 'AND'. */
export type Localized_Product_Prices_Bool_Exp = {
  _and?: InputMaybe<Array<Localized_Product_Prices_Bool_Exp>>;
  _not?: InputMaybe<Localized_Product_Prices_Bool_Exp>;
  _or?: InputMaybe<Array<Localized_Product_Prices_Bool_Exp>>;
  converted_price?: InputMaybe<Numeric_Comparison_Exp>;
  country?: InputMaybe<String_Comparison_Exp>;
  currency?: InputMaybe<String_Comparison_Exp>;
  product_kind?: InputMaybe<String_Comparison_Exp>;
  product_slug?: InputMaybe<String_Comparison_Exp>;
  usd_price_cents?: InputMaybe<Int_Comparison_Exp>;
};

/** Ordering options when selecting data from "localized_product_prices". */
export type Localized_Product_Prices_Order_By = {
  converted_price?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  currency?: InputMaybe<Order_By>;
  product_kind?: InputMaybe<Order_By>;
  product_slug?: InputMaybe<Order_By>;
  usd_price_cents?: InputMaybe<Order_By>;
};

/** select columns of table "localized_product_prices" */
export enum Localized_Product_Prices_Select_Column {
  /** column name */
  ConvertedPrice = 'converted_price',
  /** column name */
  Country = 'country',
  /** column name */
  Currency = 'currency',
  /** column name */
  ProductKind = 'product_kind',
  /** column name */
  ProductSlug = 'product_slug',
  /** column name */
  UsdPriceCents = 'usd_price_cents'
}

/** Streaming cursor of the table "localized_product_prices" */
export type Localized_Product_Prices_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Localized_Product_Prices_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Localized_Product_Prices_Stream_Cursor_Value_Input = {
  converted_price?: InputMaybe<Scalars['numeric']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  product_kind?: InputMaybe<Scalars['String']['input']>;
  product_slug?: InputMaybe<Scalars['String']['input']>;
  usd_price_cents?: InputMaybe<Scalars['Int']['input']>;
};

export type Logout_Output = {
  __typename?: 'logout_output';
  success: Scalars['Boolean']['output'];
};

/** columns and relationships of "message_chunks" */
export type Message_Chunks = {
  __typename?: 'message_chunks';
  created_at: Scalars['timestamptz']['output'];
  seq: Scalars['Int']['output'];
  text: Scalars['String']['output'];
  turn_id: Scalars['uuid']['output'];
};

/** Boolean expression to filter rows from the table "message_chunks". All fields are combined with a logical 'AND'. */
export type Message_Chunks_Bool_Exp = {
  _and?: InputMaybe<Array<Message_Chunks_Bool_Exp>>;
  _not?: InputMaybe<Message_Chunks_Bool_Exp>;
  _or?: InputMaybe<Array<Message_Chunks_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  seq?: InputMaybe<Int_Comparison_Exp>;
  text?: InputMaybe<String_Comparison_Exp>;
  turn_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** Ordering options when selecting data from "message_chunks". */
export type Message_Chunks_Order_By = {
  created_at?: InputMaybe<Order_By>;
  seq?: InputMaybe<Order_By>;
  text?: InputMaybe<Order_By>;
  turn_id?: InputMaybe<Order_By>;
};

/** select columns of table "message_chunks" */
export enum Message_Chunks_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Seq = 'seq',
  /** column name */
  Text = 'text',
  /** column name */
  TurnId = 'turn_id'
}

/** Streaming cursor of the table "message_chunks" */
export type Message_Chunks_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Message_Chunks_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Message_Chunks_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  seq?: InputMaybe<Scalars['Int']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  turn_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** columns and relationships of "message_ratings" */
export type Message_Ratings = {
  __typename?: 'message_ratings';
  created_at: Scalars['timestamptz']['output'];
  /** An object relationship */
  message: Messages;
  message_id: Scalars['uuid']['output'];
  rating: Scalars['String']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** Boolean expression to filter rows from the table "message_ratings". All fields are combined with a logical 'AND'. */
export type Message_Ratings_Bool_Exp = {
  _and?: InputMaybe<Array<Message_Ratings_Bool_Exp>>;
  _not?: InputMaybe<Message_Ratings_Bool_Exp>;
  _or?: InputMaybe<Array<Message_Ratings_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  message?: InputMaybe<Messages_Bool_Exp>;
  message_id?: InputMaybe<Uuid_Comparison_Exp>;
  rating?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "message_ratings" */
export enum Message_Ratings_Constraint {
  /** unique or primary key constraint on columns "user_id", "message_id" */
  MessageRatingsPkey = 'message_ratings_pkey'
}

/** input type for inserting data into table "message_ratings" */
export type Message_Ratings_Insert_Input = {
  message_id?: InputMaybe<Scalars['uuid']['input']>;
  rating?: InputMaybe<Scalars['String']['input']>;
};

/** response of any mutation on the table "message_ratings" */
export type Message_Ratings_Mutation_Response = {
  __typename?: 'message_ratings_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Message_Ratings>;
};

/** on_conflict condition type for table "message_ratings" */
export type Message_Ratings_On_Conflict = {
  constraint: Message_Ratings_Constraint;
  update_columns?: Array<Message_Ratings_Update_Column>;
  where?: InputMaybe<Message_Ratings_Bool_Exp>;
};

/** Ordering options when selecting data from "message_ratings". */
export type Message_Ratings_Order_By = {
  created_at?: InputMaybe<Order_By>;
  message?: InputMaybe<Messages_Order_By>;
  message_id?: InputMaybe<Order_By>;
  rating?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "message_ratings" */
export enum Message_Ratings_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  MessageId = 'message_id',
  /** column name */
  Rating = 'rating',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "message_ratings" */
export type Message_Ratings_Set_Input = {
  rating?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "message_ratings" */
export type Message_Ratings_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Message_Ratings_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Message_Ratings_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  message_id?: InputMaybe<Scalars['uuid']['input']>;
  rating?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "message_ratings" */
export enum Message_Ratings_Update_Column {
  /** column name */
  Rating = 'rating'
}

export type Message_Ratings_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Message_Ratings_Set_Input>;
  /** filter the rows which have to be updated */
  where: Message_Ratings_Bool_Exp;
};

/** columns and relationships of "messages" */
export type Messages = {
  __typename?: 'messages';
  /** An object relationship */
  conversation: Conversations;
  conversation_id: Scalars['uuid']['output'];
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  kind: Scalars['String']['output'];
  parts: Scalars['jsonb']['output'];
  role: Scalars['String']['output'];
  seq: Scalars['bigint']['output'];
  status?: Maybe<Scalars['String']['output']>;
  text: Scalars['String']['output'];
  turn_id?: Maybe<Scalars['uuid']['output']>;
};


/** columns and relationships of "messages" */
export type MessagesPartsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "messages" */
export type Messages_Aggregate = {
  __typename?: 'messages_aggregate';
  aggregate?: Maybe<Messages_Aggregate_Fields>;
  nodes: Array<Messages>;
};

export type Messages_Aggregate_Bool_Exp = {
  count?: InputMaybe<Messages_Aggregate_Bool_Exp_Count>;
};

export type Messages_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Messages_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Messages_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "messages" */
export type Messages_Aggregate_Fields = {
  __typename?: 'messages_aggregate_fields';
  avg?: Maybe<Messages_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Messages_Max_Fields>;
  min?: Maybe<Messages_Min_Fields>;
  stddev?: Maybe<Messages_Stddev_Fields>;
  stddev_pop?: Maybe<Messages_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Messages_Stddev_Samp_Fields>;
  sum?: Maybe<Messages_Sum_Fields>;
  var_pop?: Maybe<Messages_Var_Pop_Fields>;
  var_samp?: Maybe<Messages_Var_Samp_Fields>;
  variance?: Maybe<Messages_Variance_Fields>;
};


/** aggregate fields of "messages" */
export type Messages_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Messages_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "messages" */
export type Messages_Aggregate_Order_By = {
  avg?: InputMaybe<Messages_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Messages_Max_Order_By>;
  min?: InputMaybe<Messages_Min_Order_By>;
  stddev?: InputMaybe<Messages_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Messages_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Messages_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Messages_Sum_Order_By>;
  var_pop?: InputMaybe<Messages_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Messages_Var_Samp_Order_By>;
  variance?: InputMaybe<Messages_Variance_Order_By>;
};

/** aggregate avg on columns */
export type Messages_Avg_Fields = {
  __typename?: 'messages_avg_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "messages" */
export type Messages_Avg_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "messages". All fields are combined with a logical 'AND'. */
export type Messages_Bool_Exp = {
  _and?: InputMaybe<Array<Messages_Bool_Exp>>;
  _not?: InputMaybe<Messages_Bool_Exp>;
  _or?: InputMaybe<Array<Messages_Bool_Exp>>;
  conversation?: InputMaybe<Conversations_Bool_Exp>;
  conversation_id?: InputMaybe<Uuid_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  kind?: InputMaybe<String_Comparison_Exp>;
  parts?: InputMaybe<Jsonb_Comparison_Exp>;
  role?: InputMaybe<String_Comparison_Exp>;
  seq?: InputMaybe<Bigint_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  text?: InputMaybe<String_Comparison_Exp>;
  turn_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** aggregate max on columns */
export type Messages_Max_Fields = {
  __typename?: 'messages_max_fields';
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['String']['output']>;
  seq?: Maybe<Scalars['bigint']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  turn_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "messages" */
export type Messages_Max_Order_By = {
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  seq?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  text?: InputMaybe<Order_By>;
  turn_id?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Messages_Min_Fields = {
  __typename?: 'messages_min_fields';
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['String']['output']>;
  seq?: Maybe<Scalars['bigint']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  turn_id?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "messages" */
export type Messages_Min_Order_By = {
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  seq?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  text?: InputMaybe<Order_By>;
  turn_id?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "messages". */
export type Messages_Order_By = {
  conversation?: InputMaybe<Conversations_Order_By>;
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  parts?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  seq?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  text?: InputMaybe<Order_By>;
  turn_id?: InputMaybe<Order_By>;
};

/** select columns of table "messages" */
export enum Messages_Select_Column {
  /** column name */
  ConversationId = 'conversation_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Kind = 'kind',
  /** column name */
  Parts = 'parts',
  /** column name */
  Role = 'role',
  /** column name */
  Seq = 'seq',
  /** column name */
  Status = 'status',
  /** column name */
  Text = 'text',
  /** column name */
  TurnId = 'turn_id'
}

/** aggregate stddev on columns */
export type Messages_Stddev_Fields = {
  __typename?: 'messages_stddev_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "messages" */
export type Messages_Stddev_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Messages_Stddev_Pop_Fields = {
  __typename?: 'messages_stddev_pop_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "messages" */
export type Messages_Stddev_Pop_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Messages_Stddev_Samp_Fields = {
  __typename?: 'messages_stddev_samp_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "messages" */
export type Messages_Stddev_Samp_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "messages" */
export type Messages_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Messages_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Messages_Stream_Cursor_Value_Input = {
  conversation_id?: InputMaybe<Scalars['uuid']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  parts?: InputMaybe<Scalars['jsonb']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
  seq?: InputMaybe<Scalars['bigint']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  turn_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate sum on columns */
export type Messages_Sum_Fields = {
  __typename?: 'messages_sum_fields';
  seq?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "messages" */
export type Messages_Sum_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** aggregate var_pop on columns */
export type Messages_Var_Pop_Fields = {
  __typename?: 'messages_var_pop_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "messages" */
export type Messages_Var_Pop_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Messages_Var_Samp_Fields = {
  __typename?: 'messages_var_samp_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "messages" */
export type Messages_Var_Samp_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Messages_Variance_Fields = {
  __typename?: 'messages_variance_fields';
  seq?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "messages" */
export type Messages_Variance_Order_By = {
  seq?: InputMaybe<Order_By>;
};

/** columns and relationships of "model_capabilities" */
export type Model_Capabilities = {
  __typename?: 'model_capabilities';
  capability_slug: Scalars['String']['output'];
  /** An object relationship */
  model: Models;
  model_slug: Scalars['String']['output'];
};

/** order by aggregate values of table "model_capabilities" */
export type Model_Capabilities_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Model_Capabilities_Max_Order_By>;
  min?: InputMaybe<Model_Capabilities_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "model_capabilities". All fields are combined with a logical 'AND'. */
export type Model_Capabilities_Bool_Exp = {
  _and?: InputMaybe<Array<Model_Capabilities_Bool_Exp>>;
  _not?: InputMaybe<Model_Capabilities_Bool_Exp>;
  _or?: InputMaybe<Array<Model_Capabilities_Bool_Exp>>;
  capability_slug?: InputMaybe<String_Comparison_Exp>;
  model?: InputMaybe<Models_Bool_Exp>;
  model_slug?: InputMaybe<String_Comparison_Exp>;
};

/** order by max() on columns of table "model_capabilities" */
export type Model_Capabilities_Max_Order_By = {
  capability_slug?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "model_capabilities" */
export type Model_Capabilities_Min_Order_By = {
  capability_slug?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "model_capabilities". */
export type Model_Capabilities_Order_By = {
  capability_slug?: InputMaybe<Order_By>;
  model?: InputMaybe<Models_Order_By>;
  model_slug?: InputMaybe<Order_By>;
};

/** select columns of table "model_capabilities" */
export enum Model_Capabilities_Select_Column {
  /** column name */
  CapabilitySlug = 'capability_slug',
  /** column name */
  ModelSlug = 'model_slug'
}

/** Streaming cursor of the table "model_capabilities" */
export type Model_Capabilities_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Model_Capabilities_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Model_Capabilities_Stream_Cursor_Value_Input = {
  capability_slug?: InputMaybe<Scalars['String']['input']>;
  model_slug?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "model_content_restrictions" */
export type Model_Content_Restrictions = {
  __typename?: 'model_content_restrictions';
  /** An object relationship */
  model: Models;
  model_slug: Scalars['String']['output'];
  /** An object relationship */
  restriction: Content_Restrictions;
  restriction_slug: Scalars['String']['output'];
  source_url: Scalars['String']['output'];
  verified_at: Scalars['date']['output'];
};

/** order by aggregate values of table "model_content_restrictions" */
export type Model_Content_Restrictions_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Model_Content_Restrictions_Max_Order_By>;
  min?: InputMaybe<Model_Content_Restrictions_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "model_content_restrictions". All fields are combined with a logical 'AND'. */
export type Model_Content_Restrictions_Bool_Exp = {
  _and?: InputMaybe<Array<Model_Content_Restrictions_Bool_Exp>>;
  _not?: InputMaybe<Model_Content_Restrictions_Bool_Exp>;
  _or?: InputMaybe<Array<Model_Content_Restrictions_Bool_Exp>>;
  model?: InputMaybe<Models_Bool_Exp>;
  model_slug?: InputMaybe<String_Comparison_Exp>;
  restriction?: InputMaybe<Content_Restrictions_Bool_Exp>;
  restriction_slug?: InputMaybe<String_Comparison_Exp>;
  source_url?: InputMaybe<String_Comparison_Exp>;
  verified_at?: InputMaybe<Date_Comparison_Exp>;
};

/** order by max() on columns of table "model_content_restrictions" */
export type Model_Content_Restrictions_Max_Order_By = {
  model_slug?: InputMaybe<Order_By>;
  restriction_slug?: InputMaybe<Order_By>;
  source_url?: InputMaybe<Order_By>;
  verified_at?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "model_content_restrictions" */
export type Model_Content_Restrictions_Min_Order_By = {
  model_slug?: InputMaybe<Order_By>;
  restriction_slug?: InputMaybe<Order_By>;
  source_url?: InputMaybe<Order_By>;
  verified_at?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "model_content_restrictions". */
export type Model_Content_Restrictions_Order_By = {
  model?: InputMaybe<Models_Order_By>;
  model_slug?: InputMaybe<Order_By>;
  restriction?: InputMaybe<Content_Restrictions_Order_By>;
  restriction_slug?: InputMaybe<Order_By>;
  source_url?: InputMaybe<Order_By>;
  verified_at?: InputMaybe<Order_By>;
};

/** select columns of table "model_content_restrictions" */
export enum Model_Content_Restrictions_Select_Column {
  /** column name */
  ModelSlug = 'model_slug',
  /** column name */
  RestrictionSlug = 'restriction_slug',
  /** column name */
  SourceUrl = 'source_url',
  /** column name */
  VerifiedAt = 'verified_at'
}

/** Streaming cursor of the table "model_content_restrictions" */
export type Model_Content_Restrictions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Model_Content_Restrictions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Model_Content_Restrictions_Stream_Cursor_Value_Input = {
  model_slug?: InputMaybe<Scalars['String']['input']>;
  restriction_slug?: InputMaybe<Scalars['String']['input']>;
  source_url?: InputMaybe<Scalars['String']['input']>;
  verified_at?: InputMaybe<Scalars['date']['input']>;
};

/** columns and relationships of "model_translations" */
export type Model_Translations = {
  __typename?: 'model_translations';
  description?: Maybe<Scalars['String']['output']>;
  locale: Scalars['String']['output'];
  long_description?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  model: Models;
  model_slug: Scalars['String']['output'];
  updated_at: Scalars['timestamptz']['output'];
};

/** order by aggregate values of table "model_translations" */
export type Model_Translations_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Model_Translations_Max_Order_By>;
  min?: InputMaybe<Model_Translations_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "model_translations". All fields are combined with a logical 'AND'. */
export type Model_Translations_Bool_Exp = {
  _and?: InputMaybe<Array<Model_Translations_Bool_Exp>>;
  _not?: InputMaybe<Model_Translations_Bool_Exp>;
  _or?: InputMaybe<Array<Model_Translations_Bool_Exp>>;
  description?: InputMaybe<String_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  long_description?: InputMaybe<String_Comparison_Exp>;
  model?: InputMaybe<Models_Bool_Exp>;
  model_slug?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** order by max() on columns of table "model_translations" */
export type Model_Translations_Max_Order_By = {
  description?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  long_description?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "model_translations" */
export type Model_Translations_Min_Order_By = {
  description?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  long_description?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "model_translations". */
export type Model_Translations_Order_By = {
  description?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  long_description?: InputMaybe<Order_By>;
  model?: InputMaybe<Models_Order_By>;
  model_slug?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "model_translations" */
export enum Model_Translations_Select_Column {
  /** column name */
  Description = 'description',
  /** column name */
  Locale = 'locale',
  /** column name */
  LongDescription = 'long_description',
  /** column name */
  ModelSlug = 'model_slug',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** Streaming cursor of the table "model_translations" */
export type Model_Translations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Model_Translations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Model_Translations_Stream_Cursor_Value_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  long_description?: InputMaybe<Scalars['String']['input']>;
  model_slug?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** columns and relationships of "models" */
export type Models = {
  __typename?: 'models';
  aliases: Array<Scalars['String']['output']>;
  /** An array relationship */
  capabilities: Array<Model_Capabilities>;
  /** An array relationship */
  content_restrictions: Array<Model_Content_Restrictions>;
  description: Scalars['String']['output'];
  featured: Scalars['Boolean']['output'];
  icon_url?: Maybe<Scalars['String']['output']>;
  is_active: Scalars['Boolean']['output'];
  label: Scalars['String']['output'];
  long_description?: Maybe<Scalars['String']['output']>;
  max_input_images?: Maybe<Scalars['Int']['output']>;
  /** An array relationship */
  pipeline_models: Array<Pipeline_Models>;
  poster_url?: Maybe<Scalars['String']['output']>;
  provider: Scalars['String']['output'];
  /** An object relationship */
  provider_info: Providers;
  public_name?: Maybe<Scalars['String']['output']>;
  quality_score?: Maybe<Scalars['smallint']['output']>;
  slug: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
  /** An array relationship */
  translations: Array<Model_Translations>;
};


/** columns and relationships of "models" */
export type ModelsCapabilitiesArgs = {
  distinct_on?: InputMaybe<Array<Model_Capabilities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Capabilities_Order_By>>;
  where?: InputMaybe<Model_Capabilities_Bool_Exp>;
};


/** columns and relationships of "models" */
export type ModelsContent_RestrictionsArgs = {
  distinct_on?: InputMaybe<Array<Model_Content_Restrictions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Content_Restrictions_Order_By>>;
  where?: InputMaybe<Model_Content_Restrictions_Bool_Exp>;
};


/** columns and relationships of "models" */
export type ModelsPipeline_ModelsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Models_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Models_Order_By>>;
  where?: InputMaybe<Pipeline_Models_Bool_Exp>;
};


/** columns and relationships of "models" */
export type ModelsTranslationsArgs = {
  distinct_on?: InputMaybe<Array<Model_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Translations_Order_By>>;
  where?: InputMaybe<Model_Translations_Bool_Exp>;
};

/** Boolean expression to filter rows from the table "models". All fields are combined with a logical 'AND'. */
export type Models_Bool_Exp = {
  _and?: InputMaybe<Array<Models_Bool_Exp>>;
  _not?: InputMaybe<Models_Bool_Exp>;
  _or?: InputMaybe<Array<Models_Bool_Exp>>;
  aliases?: InputMaybe<String_Array_Comparison_Exp>;
  capabilities?: InputMaybe<Model_Capabilities_Bool_Exp>;
  content_restrictions?: InputMaybe<Model_Content_Restrictions_Bool_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  featured?: InputMaybe<Boolean_Comparison_Exp>;
  icon_url?: InputMaybe<String_Comparison_Exp>;
  is_active?: InputMaybe<Boolean_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  long_description?: InputMaybe<String_Comparison_Exp>;
  max_input_images?: InputMaybe<Int_Comparison_Exp>;
  pipeline_models?: InputMaybe<Pipeline_Models_Bool_Exp>;
  poster_url?: InputMaybe<String_Comparison_Exp>;
  provider?: InputMaybe<String_Comparison_Exp>;
  provider_info?: InputMaybe<Providers_Bool_Exp>;
  public_name?: InputMaybe<String_Comparison_Exp>;
  quality_score?: InputMaybe<Smallint_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
  translations?: InputMaybe<Model_Translations_Bool_Exp>;
};

/** Ordering options when selecting data from "models". */
export type Models_Order_By = {
  aliases?: InputMaybe<Order_By>;
  capabilities_aggregate?: InputMaybe<Model_Capabilities_Aggregate_Order_By>;
  content_restrictions_aggregate?: InputMaybe<Model_Content_Restrictions_Aggregate_Order_By>;
  description?: InputMaybe<Order_By>;
  featured?: InputMaybe<Order_By>;
  icon_url?: InputMaybe<Order_By>;
  is_active?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  long_description?: InputMaybe<Order_By>;
  max_input_images?: InputMaybe<Order_By>;
  pipeline_models_aggregate?: InputMaybe<Pipeline_Models_Aggregate_Order_By>;
  poster_url?: InputMaybe<Order_By>;
  provider?: InputMaybe<Order_By>;
  provider_info?: InputMaybe<Providers_Order_By>;
  public_name?: InputMaybe<Order_By>;
  quality_score?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
  translations_aggregate?: InputMaybe<Model_Translations_Aggregate_Order_By>;
};

/** select columns of table "models" */
export enum Models_Select_Column {
  /** column name */
  Aliases = 'aliases',
  /** column name */
  Description = 'description',
  /** column name */
  Featured = 'featured',
  /** column name */
  IconUrl = 'icon_url',
  /** column name */
  IsActive = 'is_active',
  /** column name */
  Label = 'label',
  /** column name */
  LongDescription = 'long_description',
  /** column name */
  MaxInputImages = 'max_input_images',
  /** column name */
  PosterUrl = 'poster_url',
  /** column name */
  Provider = 'provider',
  /** column name */
  PublicName = 'public_name',
  /** column name */
  QualityScore = 'quality_score',
  /** column name */
  Slug = 'slug',
  /** column name */
  SortOrder = 'sort_order'
}

/** Streaming cursor of the table "models" */
export type Models_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Models_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Models_Stream_Cursor_Value_Input = {
  aliases?: InputMaybe<Array<Scalars['String']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  featured?: InputMaybe<Scalars['Boolean']['input']>;
  icon_url?: InputMaybe<Scalars['String']['input']>;
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  long_description?: InputMaybe<Scalars['String']['input']>;
  max_input_images?: InputMaybe<Scalars['Int']['input']>;
  poster_url?: InputMaybe<Scalars['String']['input']>;
  provider?: InputMaybe<Scalars['String']['input']>;
  public_name?: InputMaybe<Scalars['String']['input']>;
  quality_score?: InputMaybe<Scalars['smallint']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

export type Multipart_Part_Input = {
  ETag: Scalars['String']['input'];
  PartNumber: Scalars['Int']['input'];
};

export type Multipart_Part_Url = {
  __typename?: 'multipart_part_url';
  part_number: Scalars['Int']['output'];
  url: Scalars['String']['output'];
};

/** mutation root */
export type Mutation_Root = {
  __typename?: 'mutation_root';
  /** Cancel an in-progress multi-part upload */
  abort_multipart_upload: Abort_Multipart_Upload_Output;
  /** Add a new primary affiliate code */
  add_affiliate_code: Add_Affiliate_Code_Output;
  /** Say yes or no to a plan the assistant proposed. A yes asks for the price again; at the same price or a lower one the plan runs, and at a higher one nothing runs and the plan shows the new price. */
  assistant_answer_plan: Assistant_Answer_Plan_Output;
  /** Confirm or decline the exact schedule review shown in your chat. Creation and edits require a browser session; an edit that has changed since review is not applied. Confirmation does not run the task immediately. */
  assistant_answer_schedule: Assistant_Answer_Schedule_Output;
  /** Stop a turn of the assistant that is in progress; what it used so far is charged, the rest of its hold returns. */
  assistant_cancel_turn: Assistant_Cancel_Turn_Output;
  /** Choose other files of the chat for one step of a plan that is waiting for a yes, in the order the step should take them. The step is priced again and the plan shows the new price. Nothing runs. */
  assistant_change_step_files: Assistant_Change_Step_Files_Output;
  /** Switch the model of one pending plan step (and its batch group), re-quote affected steps, and re-seal the plan without calling an LLM. */
  assistant_change_step_model: Assistant_Change_Step_Model_Output;
  /** Approve or decline a high-cost edit storyboard checkpoint in chat to resume or stop the edit. */
  assistant_edit_checkpoint: Assistant_Edit_Checkpoint_Output;
  /** Approve or decline additional credits requested mid-edit. */
  assistant_edit_overage: Assistant_Edit_Overage_Output;
  /** Apply deterministic virtual-timeline patch operations directly to a project without an LLM round-trip. */
  assistant_patch_project: Assistant_Patch_Project_Output;
  /** Restore a prior project timeline version directly without an LLM round-trip. */
  assistant_rollback_project: Assistant_Rollback_Project_Output;
  /** Run a scheduled task now, as one of its runs. It counts against the month's limit and writes into the task's chat; the next time the task is due does not change. Returns at once. */
  assistant_run_schedule: Assistant_Send_Message_Output;
  /** Make a scheduled task, or change one (the id is the person's to choose, so a save repeated is the same save). A task is a message the assistant answers again at a time of day, every day, week or month, within a limit for each run and for each month. A task that is saved is due at the next time its rhythm names. */
  assistant_save_schedule: Assistant_Save_Schedule_Output;
  /** Say something to the assistant; a null conversation starts a chat. With unattended true nobody is there to answer, so the assistant asks no question, opens no form and decides from what it has; its plans still wait for a yes. Returns at once, the answer comes through the subscriptions of the chat. */
  assistant_send_message: Assistant_Send_Message_Output;
  /** Resume a scheduled task (status must be active). Checks that there are enough credits and the task's files are still in the library, then schedules the next run. */
  assistant_set_schedule_status: Assistant_Save_Schedule_Output;
  /** Stop a plan that is running. Steps that have not started never start, the running ones are cancelled and refund as a cancelled run does, and the finished ones keep their result. */
  assistant_stop_plan: Assistant_Stop_Plan_Output;
  /** Turn a recording of the person's voice (up to 60 seconds, base64) into the words they said, to put in the box of the assistant. The recording is not kept. */
  assistant_transcribe: Assistant_Transcribe_Output;
  /** Cancel a scheduled account deletion during the grace period. */
  cancel_account_deletion: Cancel_Account_Deletion_Output;
  /** Stop a running background import */
  cancel_media_import: Import_Media_Output;
  /** Stop a pending or running pipeline run. It is charged for the work it already did, and the rest of the credits held for it are returned */
  cancel_pipeline_run?: Maybe<Cancel_Pipeline_Run_Output>;
  /** Update your profile picture */
  change_avatar: Change_Avatar_Output;
  /** Update your display name */
  change_name: Change_Name_Output;
  /** Change your password */
  change_password: Change_Password_Output;
  /** Finalize a multi-part upload and register the asset */
  complete_multipart_upload: Create_Asset_Output;
  /** Confirm and schedule account deletion from the emailed link. */
  confirm_account_deletion: Confirm_Account_Deletion_Output;
  /** Register an uploaded file as an asset */
  create_asset: Create_Asset_Output;
  /** Create a short-lived, PKCE-bound authentication handoff code */
  create_auth_handoff_code: Create_Auth_Handoff_Code_Output;
  /** Create a payment through the selected provider */
  create_payment: Payment_Output;
  /** Create a personal access token for API and MCP access */
  create_personal_access_token: Create_Personal_Access_Token_Output;
  /** Delete an asset */
  delete_asset: Delete_Asset_Output;
  /** delete data from the table: "assistant_memory" */
  delete_assistant_memory?: Maybe<Assistant_Memory_Mutation_Response>;
  /** delete single row from the table: "assistant_memory" */
  delete_assistant_memory_by_pk?: Maybe<Assistant_Memory>;
  /** delete data from the table: "assistant_schedules" */
  delete_assistant_schedules?: Maybe<Assistant_Schedules_Mutation_Response>;
  /** delete single row from the table: "assistant_schedules" */
  delete_assistant_schedules_by_pk?: Maybe<Assistant_Schedules>;
  /** delete data from the table: "conversations" */
  delete_conversations?: Maybe<Conversations_Mutation_Response>;
  /** delete single row from the table: "conversations" */
  delete_conversations_by_pk?: Maybe<Conversations>;
  /** delete data from the table: "message_ratings" */
  delete_message_ratings?: Maybe<Message_Ratings_Mutation_Response>;
  /** delete data from the table: "notifications" */
  delete_notifications?: Maybe<Notifications_Mutation_Response>;
  /** delete single row from the table: "notifications" */
  delete_notifications_by_pk?: Maybe<Notifications>;
  /** delete data from the table: "projects" */
  delete_projects?: Maybe<Projects_Mutation_Response>;
  /** delete single row from the table: "projects" */
  delete_projects_by_pk?: Maybe<Projects>;
  /** delete data from the table: "style_kits" */
  delete_style_kits?: Maybe<Style_Kits_Mutation_Response>;
  /** delete single row from the table: "style_kits" */
  delete_style_kits_by_pk?: Maybe<Style_Kits>;
  /** Create an affiliate profile and referral code for the current user if missing */
  ensure_affiliate: Ensure_Affiliate_Output;
  /** Exchange a one-time authentication handoff code */
  exchange_auth_handoff_code: Exchange_Auth_Handoff_Code_Output;
  /** Start a background import of a remote link */
  import_media_url: Import_Media_Output;
  /** Rewrite the text of a generator form's box the way the chosen model reads it best, with that model's prompt guide. Free; each person may use it 10 times a minute and 100 times a day. The text is not kept. */
  improve_prompt: Improve_Prompt_Output;
  /** Begin email verification */
  init_verification_flow: Auth_Flow;
  /** insert data into the table: "assistant_settings" */
  insert_assistant_settings?: Maybe<Assistant_Settings_Mutation_Response>;
  /** insert a single row into the table: "assistant_settings" */
  insert_assistant_settings_one?: Maybe<Assistant_Settings>;
  /** insert data into the table: "message_ratings" */
  insert_message_ratings?: Maybe<Message_Ratings_Mutation_Response>;
  /** insert a single row into the table: "message_ratings" */
  insert_message_ratings_one?: Maybe<Message_Ratings>;
  /** insert data into the table: "style_kits" */
  insert_style_kits?: Maybe<Style_Kits_Mutation_Response>;
  /** insert a single row into the table: "style_kits" */
  insert_style_kits_one?: Maybe<Style_Kits>;
  /** Sign in with email and password */
  login: Auth_Result;
  /** Sign out and revoke active sessions for the current user */
  logout: Logout_Output;
  /** Send an email link to confirm account deletion. No changes are made until the link is clicked. */
  request_account_deletion: Request_Account_Deletion_Output;
  /** Request an upload URL for a profile picture */
  request_avatar_upload: Request_Avatar_Upload_Output;
  /** Request upload URLs for a large file sent in multiple parts */
  request_multipart_upload: Request_Multipart_Upload_Output;
  /** Send a password reset email */
  request_password_reset: Auth_Result;
  /** Request a direct upload URL for a file */
  request_upload: Request_Upload_Output;
  /** Set a new password using the emailed code */
  reset_password: Auth_Result;
  /** Revoke a personal access token */
  revoke_personal_access_token: Revoke_Personal_Access_Token_Output;
  /** Start a pipeline run */
  run_pipeline?: Maybe<Run_Pipeline_Output>;
  /** Submit an email verification code */
  submit_verification_code: Auth_Result;
  /** update data of the table: "affiliate_codes" */
  update_affiliate_codes?: Maybe<Affiliate_Codes_Mutation_Response>;
  /** update single row of the table: "affiliate_codes" */
  update_affiliate_codes_by_pk?: Maybe<Affiliate_Codes>;
  /** update multiples rows of table: "affiliate_codes" */
  update_affiliate_codes_many?: Maybe<Array<Maybe<Affiliate_Codes_Mutation_Response>>>;
  /** update data of the table: "asset_imports" */
  update_asset_imports?: Maybe<Asset_Imports_Mutation_Response>;
  /** update single row of the table: "asset_imports" */
  update_asset_imports_by_pk?: Maybe<Asset_Imports>;
  /** update multiples rows of table: "asset_imports" */
  update_asset_imports_many?: Maybe<Array<Maybe<Asset_Imports_Mutation_Response>>>;
  /** update data of the table: "assets" */
  update_assets?: Maybe<Assets_Mutation_Response>;
  /** update single row of the table: "assets" */
  update_assets_by_pk?: Maybe<Assets>;
  /** update multiples rows of table: "assets" */
  update_assets_many?: Maybe<Array<Maybe<Assets_Mutation_Response>>>;
  /** update data of the table: "assistant_schedules" */
  update_assistant_schedules?: Maybe<Assistant_Schedules_Mutation_Response>;
  /** update single row of the table: "assistant_schedules" */
  update_assistant_schedules_by_pk?: Maybe<Assistant_Schedules>;
  /** update multiples rows of table: "assistant_schedules" */
  update_assistant_schedules_many?: Maybe<Array<Maybe<Assistant_Schedules_Mutation_Response>>>;
  /** update data of the table: "assistant_settings" */
  update_assistant_settings?: Maybe<Assistant_Settings_Mutation_Response>;
  /** update multiples rows of table: "assistant_settings" */
  update_assistant_settings_many?: Maybe<Array<Maybe<Assistant_Settings_Mutation_Response>>>;
  /** update data of the table: "conversations" */
  update_conversations?: Maybe<Conversations_Mutation_Response>;
  /** update single row of the table: "conversations" */
  update_conversations_by_pk?: Maybe<Conversations>;
  /** update multiples rows of table: "conversations" */
  update_conversations_many?: Maybe<Array<Maybe<Conversations_Mutation_Response>>>;
  /** update data of the table: "message_ratings" */
  update_message_ratings?: Maybe<Message_Ratings_Mutation_Response>;
  /** update multiples rows of table: "message_ratings" */
  update_message_ratings_many?: Maybe<Array<Maybe<Message_Ratings_Mutation_Response>>>;
  /** update data of the table: "notifications" */
  update_notifications?: Maybe<Notifications_Mutation_Response>;
  /** update single row of the table: "notifications" */
  update_notifications_by_pk?: Maybe<Notifications>;
  /** update multiples rows of table: "notifications" */
  update_notifications_many?: Maybe<Array<Maybe<Notifications_Mutation_Response>>>;
  /** update data of the table: "pipeline_runs" */
  update_pipeline_runs?: Maybe<Pipeline_Runs_Mutation_Response>;
  /** update single row of the table: "pipeline_runs" */
  update_pipeline_runs_by_pk?: Maybe<Pipeline_Runs>;
  /** update multiples rows of table: "pipeline_runs" */
  update_pipeline_runs_many?: Maybe<Array<Maybe<Pipeline_Runs_Mutation_Response>>>;
  /** update data of the table: "style_kits" */
  update_style_kits?: Maybe<Style_Kits_Mutation_Response>;
  /** update single row of the table: "style_kits" */
  update_style_kits_by_pk?: Maybe<Style_Kits>;
  /** update multiples rows of table: "style_kits" */
  update_style_kits_many?: Maybe<Array<Maybe<Style_Kits_Mutation_Response>>>;
  /** update data of the table: "users" */
  update_users?: Maybe<Users_Mutation_Response>;
  /** update multiples rows of table: "users" */
  update_users_many?: Maybe<Array<Maybe<Users_Mutation_Response>>>;
};


/** mutation root */
export type Mutation_RootAbort_Multipart_UploadArgs = {
  key: Scalars['String']['input'];
  upload_id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootAdd_Affiliate_CodeArgs = {
  code: Scalars['String']['input'];
  redirect_path?: InputMaybe<Scalars['String']['input']>;
};


/** mutation root */
export type Mutation_RootAssistant_Answer_PlanArgs = {
  approve: Scalars['Boolean']['input'];
  idempotency_key: Scalars['String']['input'];
  plan_message_id: Scalars['uuid']['input'];
  plan_revision?: InputMaybe<Scalars['String']['input']>;
};


/** mutation root */
export type Mutation_RootAssistant_Answer_ScheduleArgs = {
  approve: Scalars['Boolean']['input'];
  message_id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Cancel_TurnArgs = {
  turn_id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Change_Step_FilesArgs = {
  numbers: Array<Scalars['Int']['input']>;
  plan_message_id: Scalars['uuid']['input'];
  step: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Change_Step_ModelArgs = {
  model: Scalars['String']['input'];
  plan_message_id: Scalars['uuid']['input'];
  step: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Edit_CheckpointArgs = {
  approve: Scalars['Boolean']['input'];
  approved_keyframe_urls?: InputMaybe<Array<Scalars['String']['input']>>;
  note?: InputMaybe<Scalars['String']['input']>;
  plan_message_id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Edit_OverageArgs = {
  additional_cap_mc?: InputMaybe<Scalars['Int']['input']>;
  approve: Scalars['Boolean']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  plan_message_id: Scalars['uuid']['input'];
  request_id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Patch_ProjectArgs = {
  idempotency_key?: InputMaybe<Scalars['String']['input']>;
  ops: Scalars['jsonb']['input'];
  project_id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Rollback_ProjectArgs = {
  idempotency_key?: InputMaybe<Scalars['String']['input']>;
  project_id: Scalars['uuid']['input'];
  version: Scalars['Int']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Run_ScheduleArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Save_ScheduleArgs = {
  asset_ids?: InputMaybe<Array<Scalars['uuid']['input']>>;
  at_time: Scalars['String']['input'];
  cadence: Scalars['String']['input'];
  id?: InputMaybe<Scalars['uuid']['input']>;
  max_month_mc: Scalars['Int']['input'];
  max_run_mc: Scalars['Int']['input'];
  month_day?: InputMaybe<Scalars['Int']['input']>;
  task: Scalars['String']['input'];
  timezone: Scalars['String']['input'];
  title: Scalars['String']['input'];
  weekday?: InputMaybe<Scalars['Int']['input']>;
};


/** mutation root */
export type Mutation_RootAssistant_Send_MessageArgs = {
  asset_ids?: InputMaybe<Array<Scalars['uuid']['input']>>;
  conversation_id?: InputMaybe<Scalars['uuid']['input']>;
  idempotency_key: Scalars['String']['input'];
  references?: InputMaybe<Scalars['jsonb']['input']>;
  style_kit_id?: InputMaybe<Scalars['uuid']['input']>;
  text: Scalars['String']['input'];
  unattended?: InputMaybe<Scalars['Boolean']['input']>;
};


/** mutation root */
export type Mutation_RootAssistant_Set_Schedule_StatusArgs = {
  id: Scalars['uuid']['input'];
  status: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_Stop_PlanArgs = {
  plan_message_id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootAssistant_TranscribeArgs = {
  audio: Scalars['String']['input'];
  mime_type: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootCancel_Media_ImportArgs = {
  import_id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootCancel_Pipeline_RunArgs = {
  run_id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootChange_AvatarArgs = {
  avatar_url: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootChange_NameArgs = {
  name: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootChange_PasswordArgs = {
  current_password: Scalars['String']['input'];
  new_password: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootComplete_Multipart_UploadArgs = {
  content_type: Scalars['String']['input'];
  key: Scalars['String']['input'];
  parts: Array<Multipart_Part_Input>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  upload_id: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootConfirm_Account_DeletionArgs = {
  token: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootCreate_AssetArgs = {
  key: Scalars['String']['input'];
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};


/** mutation root */
export type Mutation_RootCreate_Auth_Handoff_CodeArgs = {
  code_challenge: Scalars['String']['input'];
  redirect_uri: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootCreate_PaymentArgs = {
  attempt_id: Scalars['uuid']['input'];
  country?: InputMaybe<Scalars['String']['input']>;
  credit_pack_slug: Scalars['String']['input'];
  currency_id?: InputMaybe<Scalars['String']['input']>;
  provider: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootCreate_Personal_Access_TokenArgs = {
  credit_limit?: InputMaybe<Scalars['Int']['input']>;
  expires_in_days?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  reset_period?: InputMaybe<Scalars['String']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
};


/** mutation root */
export type Mutation_RootDelete_AssetArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Assistant_MemoryArgs = {
  where: Assistant_Memory_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Assistant_Memory_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Assistant_SchedulesArgs = {
  where: Assistant_Schedules_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Assistant_Schedules_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_ConversationsArgs = {
  where: Conversations_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Conversations_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Message_RatingsArgs = {
  where: Message_Ratings_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_NotificationsArgs = {
  where: Notifications_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Notifications_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_ProjectsArgs = {
  where: Projects_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Projects_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Style_KitsArgs = {
  where: Style_Kits_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Style_Kits_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootExchange_Auth_Handoff_CodeArgs = {
  code: Scalars['String']['input'];
  code_verifier: Scalars['String']['input'];
  redirect_uri: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootImport_Media_UrlArgs = {
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  url: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootImprove_PromptArgs = {
  mode?: InputMaybe<Scalars['String']['input']>;
  model?: InputMaybe<Scalars['String']['input']>;
  pipeline: Scalars['String']['input'];
  references?: InputMaybe<Array<Scalars['String']['input']>>;
  text: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootInit_Verification_FlowArgs = {
  email?: InputMaybe<Scalars['String']['input']>;
  force?: InputMaybe<Scalars['Boolean']['input']>;
};


/** mutation root */
export type Mutation_RootInsert_Assistant_SettingsArgs = {
  objects: Array<Assistant_Settings_Insert_Input>;
  on_conflict?: InputMaybe<Assistant_Settings_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Assistant_Settings_OneArgs = {
  object: Assistant_Settings_Insert_Input;
  on_conflict?: InputMaybe<Assistant_Settings_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Message_RatingsArgs = {
  objects: Array<Message_Ratings_Insert_Input>;
  on_conflict?: InputMaybe<Message_Ratings_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Message_Ratings_OneArgs = {
  object: Message_Ratings_Insert_Input;
  on_conflict?: InputMaybe<Message_Ratings_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Style_KitsArgs = {
  objects: Array<Style_Kits_Insert_Input>;
  on_conflict?: InputMaybe<Style_Kits_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Style_Kits_OneArgs = {
  object: Style_Kits_Insert_Input;
  on_conflict?: InputMaybe<Style_Kits_On_Conflict>;
};


/** mutation root */
export type Mutation_RootLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  referral_code?: InputMaybe<Scalars['String']['input']>;
};


/** mutation root */
export type Mutation_RootRequest_Avatar_UploadArgs = {
  content_type: Scalars['String']['input'];
  filename: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootRequest_Multipart_UploadArgs = {
  content_type: Scalars['String']['input'];
  filename: Scalars['String']['input'];
  part_size?: InputMaybe<Scalars['bigint']['input']>;
  total_size: Scalars['bigint']['input'];
};


/** mutation root */
export type Mutation_RootRequest_Password_ResetArgs = {
  email: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootRequest_UploadArgs = {
  content_type: Scalars['String']['input'];
  filename: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootReset_PasswordArgs = {
  code: Scalars['String']['input'];
  email: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootRevoke_Personal_Access_TokenArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootRun_PipelineArgs = {
  input: Scalars['jsonb']['input'];
  pipeline_slug: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootSubmit_Verification_CodeArgs = {
  code: Scalars['String']['input'];
  csrf_token: Scalars['String']['input'];
  flowId: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootUpdate_Affiliate_CodesArgs = {
  _set?: InputMaybe<Affiliate_Codes_Set_Input>;
  where: Affiliate_Codes_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Affiliate_Codes_By_PkArgs = {
  _set?: InputMaybe<Affiliate_Codes_Set_Input>;
  pk_columns: Affiliate_Codes_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Affiliate_Codes_ManyArgs = {
  updates: Array<Affiliate_Codes_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Asset_ImportsArgs = {
  _set?: InputMaybe<Asset_Imports_Set_Input>;
  where: Asset_Imports_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Asset_Imports_By_PkArgs = {
  _set?: InputMaybe<Asset_Imports_Set_Input>;
  pk_columns: Asset_Imports_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Asset_Imports_ManyArgs = {
  updates: Array<Asset_Imports_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_AssetsArgs = {
  _set?: InputMaybe<Assets_Set_Input>;
  where: Assets_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Assets_By_PkArgs = {
  _set?: InputMaybe<Assets_Set_Input>;
  pk_columns: Assets_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Assets_ManyArgs = {
  updates: Array<Assets_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Assistant_SchedulesArgs = {
  _set?: InputMaybe<Assistant_Schedules_Set_Input>;
  where: Assistant_Schedules_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Assistant_Schedules_By_PkArgs = {
  _set?: InputMaybe<Assistant_Schedules_Set_Input>;
  pk_columns: Assistant_Schedules_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Assistant_Schedules_ManyArgs = {
  updates: Array<Assistant_Schedules_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Assistant_SettingsArgs = {
  _inc?: InputMaybe<Assistant_Settings_Inc_Input>;
  _set?: InputMaybe<Assistant_Settings_Set_Input>;
  where: Assistant_Settings_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Assistant_Settings_ManyArgs = {
  updates: Array<Assistant_Settings_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_ConversationsArgs = {
  _set?: InputMaybe<Conversations_Set_Input>;
  where: Conversations_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Conversations_By_PkArgs = {
  _set?: InputMaybe<Conversations_Set_Input>;
  pk_columns: Conversations_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Conversations_ManyArgs = {
  updates: Array<Conversations_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Message_RatingsArgs = {
  _set?: InputMaybe<Message_Ratings_Set_Input>;
  where: Message_Ratings_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Message_Ratings_ManyArgs = {
  updates: Array<Message_Ratings_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_NotificationsArgs = {
  _set?: InputMaybe<Notifications_Set_Input>;
  where: Notifications_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Notifications_By_PkArgs = {
  _set?: InputMaybe<Notifications_Set_Input>;
  pk_columns: Notifications_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Notifications_ManyArgs = {
  updates: Array<Notifications_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Pipeline_RunsArgs = {
  _set?: InputMaybe<Pipeline_Runs_Set_Input>;
  where: Pipeline_Runs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Pipeline_Runs_By_PkArgs = {
  _set?: InputMaybe<Pipeline_Runs_Set_Input>;
  pk_columns: Pipeline_Runs_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Pipeline_Runs_ManyArgs = {
  updates: Array<Pipeline_Runs_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Style_KitsArgs = {
  _append?: InputMaybe<Style_Kits_Append_Input>;
  _delete_at_path?: InputMaybe<Style_Kits_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Style_Kits_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Style_Kits_Delete_Key_Input>;
  _prepend?: InputMaybe<Style_Kits_Prepend_Input>;
  _set?: InputMaybe<Style_Kits_Set_Input>;
  where: Style_Kits_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Style_Kits_By_PkArgs = {
  _append?: InputMaybe<Style_Kits_Append_Input>;
  _delete_at_path?: InputMaybe<Style_Kits_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Style_Kits_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Style_Kits_Delete_Key_Input>;
  _prepend?: InputMaybe<Style_Kits_Prepend_Input>;
  _set?: InputMaybe<Style_Kits_Set_Input>;
  pk_columns: Style_Kits_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Style_Kits_ManyArgs = {
  updates: Array<Style_Kits_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_UsersArgs = {
  _set?: InputMaybe<Users_Set_Input>;
  where: Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Users_ManyArgs = {
  updates: Array<Users_Updates>;
};

/** columns and relationships of "notifications" */
export type Notifications = {
  __typename?: 'notifications';
  body?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  metadata?: Maybe<Scalars['jsonb']['output']>;
  read: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
  type: Scalars['String']['output'];
};


/** columns and relationships of "notifications" */
export type NotificationsMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "notifications" */
export type Notifications_Aggregate = {
  __typename?: 'notifications_aggregate';
  aggregate?: Maybe<Notifications_Aggregate_Fields>;
  nodes: Array<Notifications>;
};

/** aggregate fields of "notifications" */
export type Notifications_Aggregate_Fields = {
  __typename?: 'notifications_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Notifications_Max_Fields>;
  min?: Maybe<Notifications_Min_Fields>;
};


/** aggregate fields of "notifications" */
export type Notifications_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Notifications_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "notifications". All fields are combined with a logical 'AND'. */
export type Notifications_Bool_Exp = {
  _and?: InputMaybe<Array<Notifications_Bool_Exp>>;
  _not?: InputMaybe<Notifications_Bool_Exp>;
  _or?: InputMaybe<Array<Notifications_Bool_Exp>>;
  body?: InputMaybe<String_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  read?: InputMaybe<Boolean_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type Notifications_Max_Fields = {
  __typename?: 'notifications_max_fields';
  body?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Notifications_Min_Fields = {
  __typename?: 'notifications_min_fields';
  body?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "notifications" */
export type Notifications_Mutation_Response = {
  __typename?: 'notifications_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Notifications>;
};

/** Ordering options when selecting data from "notifications". */
export type Notifications_Order_By = {
  body?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  read?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
};

/** primary key columns input for table: notifications */
export type Notifications_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "notifications" */
export enum Notifications_Select_Column {
  /** column name */
  Body = 'body',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  Read = 'read',
  /** column name */
  Title = 'title',
  /** column name */
  Type = 'type'
}

/** input type for updating data in table "notifications" */
export type Notifications_Set_Input = {
  read?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Streaming cursor of the table "notifications" */
export type Notifications_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Notifications_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Notifications_Stream_Cursor_Value_Input = {
  body?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  read?: InputMaybe<Scalars['Boolean']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Notifications_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Notifications_Set_Input>;
  /** filter the rows which have to be updated */
  where: Notifications_Bool_Exp;
};

/** Boolean expression to compare columns of type "numeric". All fields are combined with logical 'AND'. */
export type Numeric_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['numeric']['input']>;
  _gt?: InputMaybe<Scalars['numeric']['input']>;
  _gte?: InputMaybe<Scalars['numeric']['input']>;
  _in?: InputMaybe<Array<Scalars['numeric']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['numeric']['input']>;
  _lte?: InputMaybe<Scalars['numeric']['input']>;
  _neq?: InputMaybe<Scalars['numeric']['input']>;
  _nin?: InputMaybe<Array<Scalars['numeric']['input']>>;
};

/** column ordering options */
export enum Order_By {
  /** in ascending order, nulls last */
  Asc = 'asc',
  /** in ascending order, nulls first */
  AscNullsFirst = 'asc_nulls_first',
  /** in ascending order, nulls last */
  AscNullsLast = 'asc_nulls_last',
  /** in descending order, nulls first */
  Desc = 'desc',
  /** in descending order, nulls first */
  DescNullsFirst = 'desc_nulls_first',
  /** in descending order, nulls last */
  DescNullsLast = 'desc_nulls_last'
}

export type Payment_Output = {
  __typename?: 'payment_output';
  amount: Scalars['String']['output'];
  amount_paid_usdt?: Maybe<Scalars['Float']['output']>;
  asset?: Maybe<Scalars['String']['output']>;
  /** Bonus credits a sale adds to this order on top of credits, at no extra cost. 0 or null when the order earns none. */
  bonus_credits?: Maybe<Scalars['Int']['output']>;
  confirmations?: Maybe<Scalars['Int']['output']>;
  created_at?: Maybe<Scalars['String']['output']>;
  credits: Scalars['Float']['output'];
  currency?: Maybe<Scalars['String']['output']>;
  currency_id?: Maybe<Scalars['String']['output']>;
  deposit_address?: Maybe<Scalars['String']['output']>;
  detail?: Maybe<Scalars['String']['output']>;
  expected_usdt?: Maybe<Scalars['Float']['output']>;
  expires_at: Scalars['String']['output'];
  granted_at?: Maybe<Scalars['String']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  network?: Maybe<Scalars['String']['output']>;
  payment_id: Scalars['String']['output'];
  payment_uri?: Maybe<Scalars['String']['output']>;
  provider: Scalars['String']['output'];
  qr_code_data_url?: Maybe<Scalars['String']['output']>;
  remaining_amount?: Maybe<Scalars['String']['output']>;
  required_confirmations?: Maybe<Scalars['Int']['output']>;
  status: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
  top_up_payment_uri?: Maybe<Scalars['String']['output']>;
  top_up_qr_code_data_url?: Maybe<Scalars['String']['output']>;
  tx_hash?: Maybe<Scalars['String']['output']>;
};

/** columns and relationships of "payment_provider_resolved_row" */
export type Payment_Provider_Resolved_Row = {
  __typename?: 'payment_provider_resolved_row';
  description?: Maybe<Scalars['String']['output']>;
  fee_bps?: Maybe<Scalars['Int']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  price_source?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
};

/** Boolean expression to filter rows from the table "payment_provider_resolved_row". All fields are combined with a logical 'AND'. */
export type Payment_Provider_Resolved_Row_Bool_Exp = {
  _and?: InputMaybe<Array<Payment_Provider_Resolved_Row_Bool_Exp>>;
  _not?: InputMaybe<Payment_Provider_Resolved_Row_Bool_Exp>;
  _or?: InputMaybe<Array<Payment_Provider_Resolved_Row_Bool_Exp>>;
  description?: InputMaybe<String_Comparison_Exp>;
  fee_bps?: InputMaybe<Int_Comparison_Exp>;
  kind?: InputMaybe<String_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  price_source?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
};

/** Ordering options when selecting data from "payment_provider_resolved_row". */
export type Payment_Provider_Resolved_Row_Order_By = {
  description?: InputMaybe<Order_By>;
  fee_bps?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  price_source?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** select columns of table "payment_provider_resolved_row" */
export enum Payment_Provider_Resolved_Row_Select_Column {
  /** column name */
  Description = 'description',
  /** column name */
  FeeBps = 'fee_bps',
  /** column name */
  Kind = 'kind',
  /** column name */
  Label = 'label',
  /** column name */
  PriceSource = 'price_source',
  /** column name */
  Slug = 'slug',
  /** column name */
  SortOrder = 'sort_order'
}

/** Streaming cursor of the table "payment_provider_resolved_row" */
export type Payment_Provider_Resolved_Row_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Payment_Provider_Resolved_Row_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Payment_Provider_Resolved_Row_Stream_Cursor_Value_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  fee_bps?: InputMaybe<Scalars['Int']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  price_source?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** columns and relationships of "payment_providers" */
export type Payment_Providers = {
  __typename?: 'payment_providers';
  description?: Maybe<Scalars['String']['output']>;
  enabled: Scalars['Boolean']['output'];
  fee_bps: Scalars['Int']['output'];
  kind: Scalars['String']['output'];
  label: Scalars['String']['output'];
  price_source: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
};

/** Boolean expression to filter rows from the table "payment_providers". All fields are combined with a logical 'AND'. */
export type Payment_Providers_Bool_Exp = {
  _and?: InputMaybe<Array<Payment_Providers_Bool_Exp>>;
  _not?: InputMaybe<Payment_Providers_Bool_Exp>;
  _or?: InputMaybe<Array<Payment_Providers_Bool_Exp>>;
  description?: InputMaybe<String_Comparison_Exp>;
  enabled?: InputMaybe<Boolean_Comparison_Exp>;
  fee_bps?: InputMaybe<Int_Comparison_Exp>;
  kind?: InputMaybe<String_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  price_source?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
};

/** Ordering options when selecting data from "payment_providers". */
export type Payment_Providers_Order_By = {
  description?: InputMaybe<Order_By>;
  enabled?: InputMaybe<Order_By>;
  fee_bps?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  price_source?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** select columns of table "payment_providers" */
export enum Payment_Providers_Select_Column {
  /** column name */
  Description = 'description',
  /** column name */
  Enabled = 'enabled',
  /** column name */
  FeeBps = 'fee_bps',
  /** column name */
  Kind = 'kind',
  /** column name */
  Label = 'label',
  /** column name */
  PriceSource = 'price_source',
  /** column name */
  Slug = 'slug',
  /** column name */
  SortOrder = 'sort_order'
}

/** Streaming cursor of the table "payment_providers" */
export type Payment_Providers_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Payment_Providers_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Payment_Providers_Stream_Cursor_Value_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  fee_bps?: InputMaybe<Scalars['Int']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  price_source?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** columns and relationships of "personal_access_tokens" */
export type Personal_Access_Tokens = {
  __typename?: 'personal_access_tokens';
  created_at: Scalars['timestamptz']['output'];
  credit_limit_mc?: Maybe<Scalars['bigint']['output']>;
  expires_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  last_used_at?: Maybe<Scalars['timestamptz']['output']>;
  lifetime_used_mc: Scalars['bigint']['output'];
  name: Scalars['String']['output'];
  reset_period: Scalars['String']['output'];
  revoked_at?: Maybe<Scalars['timestamptz']['output']>;
  scopes: Array<Scalars['String']['output']>;
  /** An object relationship */
  user: Users;
  window_reserved_mc: Scalars['bigint']['output'];
  window_start?: Maybe<Scalars['timestamptz']['output']>;
  window_used_mc: Scalars['bigint']['output'];
};

/** aggregated selection of "personal_access_tokens" */
export type Personal_Access_Tokens_Aggregate = {
  __typename?: 'personal_access_tokens_aggregate';
  aggregate?: Maybe<Personal_Access_Tokens_Aggregate_Fields>;
  nodes: Array<Personal_Access_Tokens>;
};

/** aggregate fields of "personal_access_tokens" */
export type Personal_Access_Tokens_Aggregate_Fields = {
  __typename?: 'personal_access_tokens_aggregate_fields';
  avg?: Maybe<Personal_Access_Tokens_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Personal_Access_Tokens_Max_Fields>;
  min?: Maybe<Personal_Access_Tokens_Min_Fields>;
  stddev?: Maybe<Personal_Access_Tokens_Stddev_Fields>;
  stddev_pop?: Maybe<Personal_Access_Tokens_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Personal_Access_Tokens_Stddev_Samp_Fields>;
  sum?: Maybe<Personal_Access_Tokens_Sum_Fields>;
  var_pop?: Maybe<Personal_Access_Tokens_Var_Pop_Fields>;
  var_samp?: Maybe<Personal_Access_Tokens_Var_Samp_Fields>;
  variance?: Maybe<Personal_Access_Tokens_Variance_Fields>;
};


/** aggregate fields of "personal_access_tokens" */
export type Personal_Access_Tokens_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Personal_Access_Tokens_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Personal_Access_Tokens_Avg_Fields = {
  __typename?: 'personal_access_tokens_avg_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "personal_access_tokens". All fields are combined with a logical 'AND'. */
export type Personal_Access_Tokens_Bool_Exp = {
  _and?: InputMaybe<Array<Personal_Access_Tokens_Bool_Exp>>;
  _not?: InputMaybe<Personal_Access_Tokens_Bool_Exp>;
  _or?: InputMaybe<Array<Personal_Access_Tokens_Bool_Exp>>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  credit_limit_mc?: InputMaybe<Bigint_Comparison_Exp>;
  expires_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  last_used_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  lifetime_used_mc?: InputMaybe<Bigint_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  reset_period?: InputMaybe<String_Comparison_Exp>;
  revoked_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  scopes?: InputMaybe<String_Array_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  window_reserved_mc?: InputMaybe<Bigint_Comparison_Exp>;
  window_start?: InputMaybe<Timestamptz_Comparison_Exp>;
  window_used_mc?: InputMaybe<Bigint_Comparison_Exp>;
};

/** aggregate max on columns */
export type Personal_Access_Tokens_Max_Fields = {
  __typename?: 'personal_access_tokens_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  credit_limit_mc?: Maybe<Scalars['bigint']['output']>;
  expires_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_used_at?: Maybe<Scalars['timestamptz']['output']>;
  lifetime_used_mc?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  reset_period?: Maybe<Scalars['String']['output']>;
  revoked_at?: Maybe<Scalars['timestamptz']['output']>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  window_reserved_mc?: Maybe<Scalars['bigint']['output']>;
  window_start?: Maybe<Scalars['timestamptz']['output']>;
  window_used_mc?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate min on columns */
export type Personal_Access_Tokens_Min_Fields = {
  __typename?: 'personal_access_tokens_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  credit_limit_mc?: Maybe<Scalars['bigint']['output']>;
  expires_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  last_used_at?: Maybe<Scalars['timestamptz']['output']>;
  lifetime_used_mc?: Maybe<Scalars['bigint']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  reset_period?: Maybe<Scalars['String']['output']>;
  revoked_at?: Maybe<Scalars['timestamptz']['output']>;
  scopes?: Maybe<Array<Scalars['String']['output']>>;
  window_reserved_mc?: Maybe<Scalars['bigint']['output']>;
  window_start?: Maybe<Scalars['timestamptz']['output']>;
  window_used_mc?: Maybe<Scalars['bigint']['output']>;
};

/** Ordering options when selecting data from "personal_access_tokens". */
export type Personal_Access_Tokens_Order_By = {
  created_at?: InputMaybe<Order_By>;
  credit_limit_mc?: InputMaybe<Order_By>;
  expires_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  last_used_at?: InputMaybe<Order_By>;
  lifetime_used_mc?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  reset_period?: InputMaybe<Order_By>;
  revoked_at?: InputMaybe<Order_By>;
  scopes?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  window_reserved_mc?: InputMaybe<Order_By>;
  window_start?: InputMaybe<Order_By>;
  window_used_mc?: InputMaybe<Order_By>;
};

/** select columns of table "personal_access_tokens" */
export enum Personal_Access_Tokens_Select_Column {
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  CreditLimitMc = 'credit_limit_mc',
  /** column name */
  ExpiresAt = 'expires_at',
  /** column name */
  Id = 'id',
  /** column name */
  LastUsedAt = 'last_used_at',
  /** column name */
  LifetimeUsedMc = 'lifetime_used_mc',
  /** column name */
  Name = 'name',
  /** column name */
  ResetPeriod = 'reset_period',
  /** column name */
  RevokedAt = 'revoked_at',
  /** column name */
  Scopes = 'scopes',
  /** column name */
  WindowReservedMc = 'window_reserved_mc',
  /** column name */
  WindowStart = 'window_start',
  /** column name */
  WindowUsedMc = 'window_used_mc'
}

/** aggregate stddev on columns */
export type Personal_Access_Tokens_Stddev_Fields = {
  __typename?: 'personal_access_tokens_stddev_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Personal_Access_Tokens_Stddev_Pop_Fields = {
  __typename?: 'personal_access_tokens_stddev_pop_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Personal_Access_Tokens_Stddev_Samp_Fields = {
  __typename?: 'personal_access_tokens_stddev_samp_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "personal_access_tokens" */
export type Personal_Access_Tokens_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Personal_Access_Tokens_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Personal_Access_Tokens_Stream_Cursor_Value_Input = {
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credit_limit_mc?: InputMaybe<Scalars['bigint']['input']>;
  expires_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  last_used_at?: InputMaybe<Scalars['timestamptz']['input']>;
  lifetime_used_mc?: InputMaybe<Scalars['bigint']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  reset_period?: InputMaybe<Scalars['String']['input']>;
  revoked_at?: InputMaybe<Scalars['timestamptz']['input']>;
  scopes?: InputMaybe<Array<Scalars['String']['input']>>;
  window_reserved_mc?: InputMaybe<Scalars['bigint']['input']>;
  window_start?: InputMaybe<Scalars['timestamptz']['input']>;
  window_used_mc?: InputMaybe<Scalars['bigint']['input']>;
};

/** aggregate sum on columns */
export type Personal_Access_Tokens_Sum_Fields = {
  __typename?: 'personal_access_tokens_sum_fields';
  credit_limit_mc?: Maybe<Scalars['bigint']['output']>;
  lifetime_used_mc?: Maybe<Scalars['bigint']['output']>;
  window_reserved_mc?: Maybe<Scalars['bigint']['output']>;
  window_used_mc?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate var_pop on columns */
export type Personal_Access_Tokens_Var_Pop_Fields = {
  __typename?: 'personal_access_tokens_var_pop_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Personal_Access_Tokens_Var_Samp_Fields = {
  __typename?: 'personal_access_tokens_var_samp_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Personal_Access_Tokens_Variance_Fields = {
  __typename?: 'personal_access_tokens_variance_fields';
  credit_limit_mc?: Maybe<Scalars['Float']['output']>;
  lifetime_used_mc?: Maybe<Scalars['Float']['output']>;
  window_reserved_mc?: Maybe<Scalars['Float']['output']>;
  window_used_mc?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "pipeline_models" */
export type Pipeline_Models = {
  __typename?: 'pipeline_models';
  auto_route_order?: Maybe<Scalars['Int']['output']>;
  input_schema: Scalars['jsonb']['output'];
  /** An object relationship */
  model: Models;
  model_slug: Scalars['String']['output'];
  /** An object relationship */
  pipeline: Pipelines;
  pipeline_slug: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
};


/** columns and relationships of "pipeline_models" */
export type Pipeline_ModelsInput_SchemaArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** order by aggregate values of table "pipeline_models" */
export type Pipeline_Models_Aggregate_Order_By = {
  avg?: InputMaybe<Pipeline_Models_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Pipeline_Models_Max_Order_By>;
  min?: InputMaybe<Pipeline_Models_Min_Order_By>;
  stddev?: InputMaybe<Pipeline_Models_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Pipeline_Models_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Pipeline_Models_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Pipeline_Models_Sum_Order_By>;
  var_pop?: InputMaybe<Pipeline_Models_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Pipeline_Models_Var_Samp_Order_By>;
  variance?: InputMaybe<Pipeline_Models_Variance_Order_By>;
};

/** order by avg() on columns of table "pipeline_models" */
export type Pipeline_Models_Avg_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "pipeline_models". All fields are combined with a logical 'AND'. */
export type Pipeline_Models_Bool_Exp = {
  _and?: InputMaybe<Array<Pipeline_Models_Bool_Exp>>;
  _not?: InputMaybe<Pipeline_Models_Bool_Exp>;
  _or?: InputMaybe<Array<Pipeline_Models_Bool_Exp>>;
  auto_route_order?: InputMaybe<Int_Comparison_Exp>;
  input_schema?: InputMaybe<Jsonb_Comparison_Exp>;
  model?: InputMaybe<Models_Bool_Exp>;
  model_slug?: InputMaybe<String_Comparison_Exp>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
};

/** order by max() on columns of table "pipeline_models" */
export type Pipeline_Models_Max_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "pipeline_models" */
export type Pipeline_Models_Min_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "pipeline_models". */
export type Pipeline_Models_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  input_schema?: InputMaybe<Order_By>;
  model?: InputMaybe<Models_Order_By>;
  model_slug?: InputMaybe<Order_By>;
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** select columns of table "pipeline_models" */
export enum Pipeline_Models_Select_Column {
  /** column name */
  AutoRouteOrder = 'auto_route_order',
  /** column name */
  InputSchema = 'input_schema',
  /** column name */
  ModelSlug = 'model_slug',
  /** column name */
  PipelineSlug = 'pipeline_slug',
  /** column name */
  SortOrder = 'sort_order'
}

/** order by stddev() on columns of table "pipeline_models" */
export type Pipeline_Models_Stddev_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** order by stddev_pop() on columns of table "pipeline_models" */
export type Pipeline_Models_Stddev_Pop_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** order by stddev_samp() on columns of table "pipeline_models" */
export type Pipeline_Models_Stddev_Samp_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "pipeline_models" */
export type Pipeline_Models_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Pipeline_Models_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Pipeline_Models_Stream_Cursor_Value_Input = {
  auto_route_order?: InputMaybe<Scalars['Int']['input']>;
  input_schema?: InputMaybe<Scalars['jsonb']['input']>;
  model_slug?: InputMaybe<Scalars['String']['input']>;
  pipeline_slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
};

/** order by sum() on columns of table "pipeline_models" */
export type Pipeline_Models_Sum_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** order by var_pop() on columns of table "pipeline_models" */
export type Pipeline_Models_Var_Pop_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** order by var_samp() on columns of table "pipeline_models" */
export type Pipeline_Models_Var_Samp_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** order by variance() on columns of table "pipeline_models" */
export type Pipeline_Models_Variance_Order_By = {
  auto_route_order?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
};

/** columns and relationships of "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases = {
  __typename?: 'pipeline_parameter_aliases';
  alias: Scalars['String']['output'];
  name: Scalars['String']['output'];
  number_scale?: Maybe<Scalars['numeric']['output']>;
  numeric_string: Scalars['Boolean']['output'];
  /** An object relationship */
  pipeline: Pipelines;
  pipeline_slug: Scalars['String']['output'];
  side: Scalars['String']['output'];
  value_map?: Maybe<Scalars['jsonb']['output']>;
};


/** columns and relationships of "pipeline_parameter_aliases" */
export type Pipeline_Parameter_AliasesValue_MapArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** order by aggregate values of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Aggregate_Order_By = {
  avg?: InputMaybe<Pipeline_Parameter_Aliases_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Pipeline_Parameter_Aliases_Max_Order_By>;
  min?: InputMaybe<Pipeline_Parameter_Aliases_Min_Order_By>;
  stddev?: InputMaybe<Pipeline_Parameter_Aliases_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Pipeline_Parameter_Aliases_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Pipeline_Parameter_Aliases_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Pipeline_Parameter_Aliases_Sum_Order_By>;
  var_pop?: InputMaybe<Pipeline_Parameter_Aliases_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Pipeline_Parameter_Aliases_Var_Samp_Order_By>;
  variance?: InputMaybe<Pipeline_Parameter_Aliases_Variance_Order_By>;
};

/** order by avg() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Avg_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "pipeline_parameter_aliases". All fields are combined with a logical 'AND'. */
export type Pipeline_Parameter_Aliases_Bool_Exp = {
  _and?: InputMaybe<Array<Pipeline_Parameter_Aliases_Bool_Exp>>;
  _not?: InputMaybe<Pipeline_Parameter_Aliases_Bool_Exp>;
  _or?: InputMaybe<Array<Pipeline_Parameter_Aliases_Bool_Exp>>;
  alias?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  number_scale?: InputMaybe<Numeric_Comparison_Exp>;
  numeric_string?: InputMaybe<Boolean_Comparison_Exp>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_slug?: InputMaybe<String_Comparison_Exp>;
  side?: InputMaybe<String_Comparison_Exp>;
  value_map?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** order by max() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Max_Order_By = {
  alias?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  number_scale?: InputMaybe<Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  side?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Min_Order_By = {
  alias?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  number_scale?: InputMaybe<Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  side?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "pipeline_parameter_aliases". */
export type Pipeline_Parameter_Aliases_Order_By = {
  alias?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  number_scale?: InputMaybe<Order_By>;
  numeric_string?: InputMaybe<Order_By>;
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  side?: InputMaybe<Order_By>;
  value_map?: InputMaybe<Order_By>;
};

/** select columns of table "pipeline_parameter_aliases" */
export enum Pipeline_Parameter_Aliases_Select_Column {
  /** column name */
  Alias = 'alias',
  /** column name */
  Name = 'name',
  /** column name */
  NumberScale = 'number_scale',
  /** column name */
  NumericString = 'numeric_string',
  /** column name */
  PipelineSlug = 'pipeline_slug',
  /** column name */
  Side = 'side',
  /** column name */
  ValueMap = 'value_map'
}

/** order by stddev() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Stddev_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** order by stddev_pop() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Stddev_Pop_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** order by stddev_samp() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Stddev_Samp_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Pipeline_Parameter_Aliases_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Pipeline_Parameter_Aliases_Stream_Cursor_Value_Input = {
  alias?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  number_scale?: InputMaybe<Scalars['numeric']['input']>;
  numeric_string?: InputMaybe<Scalars['Boolean']['input']>;
  pipeline_slug?: InputMaybe<Scalars['String']['input']>;
  side?: InputMaybe<Scalars['String']['input']>;
  value_map?: InputMaybe<Scalars['jsonb']['input']>;
};

/** order by sum() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Sum_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** order by var_pop() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Var_Pop_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** order by var_samp() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Var_Samp_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

/** order by variance() on columns of table "pipeline_parameter_aliases" */
export type Pipeline_Parameter_Aliases_Variance_Order_By = {
  number_scale?: InputMaybe<Order_By>;
};

export type Pipeline_Pricing_Row = {
  __typename?: 'pipeline_pricing_row';
  /** True for a pipeline charged for what a run uses, whose price is not known before it runs: from_mc is then what a run usually costs, and to_mc the most one can cost. */
  estimate_is_partial: Scalars['Boolean']['output'];
  from_mc: Scalars['Int']['output'];
  metered: Scalars['Boolean']['output'];
  slug: Scalars['String']['output'];
  to_mc?: Maybe<Scalars['Int']['output']>;
};

/** columns and relationships of "pipeline_runs" */
export type Pipeline_Runs = {
  __typename?: 'pipeline_runs';
  agent_actual_credits_mc?: Maybe<Scalars['Int']['output']>;
  /** A computed field, executes function "pipeline_run_assets_resolved" */
  assets?: Maybe<Array<Assets>>;
  completed_at?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  conversation?: Maybe<Conversations>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at: Scalars['timestamptz']['output'];
  credits_charged?: Maybe<Scalars['Int']['output']>;
  envelope_breakdown?: Maybe<Scalars['jsonb']['output']>;
  envelope_checkpoint_stage?: Maybe<Scalars['String']['output']>;
  error_message?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  input: Scalars['jsonb']['output'];
  /** A computed field, executes function "pipeline_run_internal" */
  internal?: Maybe<Scalars['Boolean']['output']>;
  output?: Maybe<Scalars['jsonb']['output']>;
  parent_run_id?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  pipeline: Pipelines;
  pipeline_id: Scalars['uuid']['output'];
  /** A computed field, executes function "pipeline_run_pipeline_name" */
  pipeline_name?: Maybe<Scalars['String']['output']>;
  plan_message_id?: Maybe<Scalars['uuid']['output']>;
  plan_step?: Maybe<Scalars['String']['output']>;
  share_token?: Maybe<Scalars['uuid']['output']>;
  share_watermark: Scalars['Boolean']['output'];
  started_at?: Maybe<Scalars['timestamptz']['output']>;
  status: Scalars['String']['output'];
  temporal_workflow_id?: Maybe<Scalars['String']['output']>;
  turn_id?: Maybe<Scalars['uuid']['output']>;
  /** An object relationship */
  user: Users;
  workflow_execution?: Maybe<Executions_Visibility>;
};


/** columns and relationships of "pipeline_runs" */
export type Pipeline_RunsAssetsArgs = {
  distinct_on?: InputMaybe<Array<Assets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assets_Order_By>>;
  where?: InputMaybe<Assets_Bool_Exp>;
};


/** columns and relationships of "pipeline_runs" */
export type Pipeline_RunsEnvelope_BreakdownArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipeline_runs" */
export type Pipeline_RunsInputArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipeline_runs" */
export type Pipeline_RunsOutputArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "pipeline_runs" */
export type Pipeline_Runs_Aggregate = {
  __typename?: 'pipeline_runs_aggregate';
  aggregate?: Maybe<Pipeline_Runs_Aggregate_Fields>;
  nodes: Array<Pipeline_Runs>;
};

/** aggregate fields of "pipeline_runs" */
export type Pipeline_Runs_Aggregate_Fields = {
  __typename?: 'pipeline_runs_aggregate_fields';
  avg?: Maybe<Pipeline_Runs_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Pipeline_Runs_Max_Fields>;
  min?: Maybe<Pipeline_Runs_Min_Fields>;
  stddev?: Maybe<Pipeline_Runs_Stddev_Fields>;
  stddev_pop?: Maybe<Pipeline_Runs_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Pipeline_Runs_Stddev_Samp_Fields>;
  sum?: Maybe<Pipeline_Runs_Sum_Fields>;
  var_pop?: Maybe<Pipeline_Runs_Var_Pop_Fields>;
  var_samp?: Maybe<Pipeline_Runs_Var_Samp_Fields>;
  variance?: Maybe<Pipeline_Runs_Variance_Fields>;
};


/** aggregate fields of "pipeline_runs" */
export type Pipeline_Runs_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Pipeline_Runs_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Pipeline_Runs_Avg_Fields = {
  __typename?: 'pipeline_runs_avg_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "pipeline_runs". All fields are combined with a logical 'AND'. */
export type Pipeline_Runs_Bool_Exp = {
  _and?: InputMaybe<Array<Pipeline_Runs_Bool_Exp>>;
  _not?: InputMaybe<Pipeline_Runs_Bool_Exp>;
  _or?: InputMaybe<Array<Pipeline_Runs_Bool_Exp>>;
  agent_actual_credits_mc?: InputMaybe<Int_Comparison_Exp>;
  assets?: InputMaybe<Assets_Bool_Exp>;
  completed_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  conversation?: InputMaybe<Conversations_Bool_Exp>;
  conversation_id?: InputMaybe<Uuid_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  credits_charged?: InputMaybe<Int_Comparison_Exp>;
  envelope_breakdown?: InputMaybe<Jsonb_Comparison_Exp>;
  envelope_checkpoint_stage?: InputMaybe<String_Comparison_Exp>;
  error_message?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  input?: InputMaybe<Jsonb_Comparison_Exp>;
  internal?: InputMaybe<Boolean_Comparison_Exp>;
  output?: InputMaybe<Jsonb_Comparison_Exp>;
  parent_run_id?: InputMaybe<Uuid_Comparison_Exp>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_id?: InputMaybe<Uuid_Comparison_Exp>;
  pipeline_name?: InputMaybe<String_Comparison_Exp>;
  plan_message_id?: InputMaybe<Uuid_Comparison_Exp>;
  plan_step?: InputMaybe<String_Comparison_Exp>;
  share_token?: InputMaybe<Uuid_Comparison_Exp>;
  share_watermark?: InputMaybe<Boolean_Comparison_Exp>;
  started_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  temporal_workflow_id?: InputMaybe<String_Comparison_Exp>;
  turn_id?: InputMaybe<Uuid_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
};

/** aggregate max on columns */
export type Pipeline_Runs_Max_Fields = {
  __typename?: 'pipeline_runs_max_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Int']['output']>;
  completed_at?: Maybe<Scalars['timestamptz']['output']>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  credits_charged?: Maybe<Scalars['Int']['output']>;
  envelope_checkpoint_stage?: Maybe<Scalars['String']['output']>;
  error_message?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  parent_run_id?: Maybe<Scalars['uuid']['output']>;
  pipeline_id?: Maybe<Scalars['uuid']['output']>;
  /** A computed field, executes function "pipeline_run_pipeline_name" */
  pipeline_name?: Maybe<Scalars['String']['output']>;
  plan_message_id?: Maybe<Scalars['uuid']['output']>;
  plan_step?: Maybe<Scalars['String']['output']>;
  share_token?: Maybe<Scalars['uuid']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  temporal_workflow_id?: Maybe<Scalars['String']['output']>;
  turn_id?: Maybe<Scalars['uuid']['output']>;
};

/** aggregate min on columns */
export type Pipeline_Runs_Min_Fields = {
  __typename?: 'pipeline_runs_min_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Int']['output']>;
  completed_at?: Maybe<Scalars['timestamptz']['output']>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  credits_charged?: Maybe<Scalars['Int']['output']>;
  envelope_checkpoint_stage?: Maybe<Scalars['String']['output']>;
  error_message?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  parent_run_id?: Maybe<Scalars['uuid']['output']>;
  pipeline_id?: Maybe<Scalars['uuid']['output']>;
  /** A computed field, executes function "pipeline_run_pipeline_name" */
  pipeline_name?: Maybe<Scalars['String']['output']>;
  plan_message_id?: Maybe<Scalars['uuid']['output']>;
  plan_step?: Maybe<Scalars['String']['output']>;
  share_token?: Maybe<Scalars['uuid']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  temporal_workflow_id?: Maybe<Scalars['String']['output']>;
  turn_id?: Maybe<Scalars['uuid']['output']>;
};

/** response of any mutation on the table "pipeline_runs" */
export type Pipeline_Runs_Mutation_Response = {
  __typename?: 'pipeline_runs_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Pipeline_Runs>;
};

/** Ordering options when selecting data from "pipeline_runs". */
export type Pipeline_Runs_Order_By = {
  agent_actual_credits_mc?: InputMaybe<Order_By>;
  assets_aggregate?: InputMaybe<Assets_Aggregate_Order_By>;
  completed_at?: InputMaybe<Order_By>;
  conversation?: InputMaybe<Conversations_Order_By>;
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  credits_charged?: InputMaybe<Order_By>;
  envelope_breakdown?: InputMaybe<Order_By>;
  envelope_checkpoint_stage?: InputMaybe<Order_By>;
  error_message?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input?: InputMaybe<Order_By>;
  internal?: InputMaybe<Order_By>;
  output?: InputMaybe<Order_By>;
  parent_run_id?: InputMaybe<Order_By>;
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  pipeline_name?: InputMaybe<Order_By>;
  plan_message_id?: InputMaybe<Order_By>;
  plan_step?: InputMaybe<Order_By>;
  share_token?: InputMaybe<Order_By>;
  share_watermark?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  temporal_workflow_id?: InputMaybe<Order_By>;
  turn_id?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
};

/** primary key columns input for table: pipeline_runs */
export type Pipeline_Runs_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "pipeline_runs" */
export enum Pipeline_Runs_Select_Column {
  /** column name */
  AgentActualCreditsMc = 'agent_actual_credits_mc',
  /** column name */
  CompletedAt = 'completed_at',
  /** column name */
  ConversationId = 'conversation_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  CreditsCharged = 'credits_charged',
  /** column name */
  EnvelopeBreakdown = 'envelope_breakdown',
  /** column name */
  EnvelopeCheckpointStage = 'envelope_checkpoint_stage',
  /** column name */
  ErrorMessage = 'error_message',
  /** column name */
  Id = 'id',
  /** column name */
  Input = 'input',
  /** column name */
  Output = 'output',
  /** column name */
  ParentRunId = 'parent_run_id',
  /** column name */
  PipelineId = 'pipeline_id',
  /** column name */
  PlanMessageId = 'plan_message_id',
  /** column name */
  PlanStep = 'plan_step',
  /** column name */
  ShareToken = 'share_token',
  /** column name */
  ShareWatermark = 'share_watermark',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  Status = 'status',
  /** column name */
  TemporalWorkflowId = 'temporal_workflow_id',
  /** column name */
  TurnId = 'turn_id'
}

/** input type for updating data in table "pipeline_runs" */
export type Pipeline_Runs_Set_Input = {
  share_token?: InputMaybe<Scalars['uuid']['input']>;
  share_watermark?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate stddev on columns */
export type Pipeline_Runs_Stddev_Fields = {
  __typename?: 'pipeline_runs_stddev_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Pipeline_Runs_Stddev_Pop_Fields = {
  __typename?: 'pipeline_runs_stddev_pop_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Pipeline_Runs_Stddev_Samp_Fields = {
  __typename?: 'pipeline_runs_stddev_samp_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "pipeline_runs" */
export type Pipeline_Runs_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Pipeline_Runs_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Pipeline_Runs_Stream_Cursor_Value_Input = {
  agent_actual_credits_mc?: InputMaybe<Scalars['Int']['input']>;
  completed_at?: InputMaybe<Scalars['timestamptz']['input']>;
  conversation_id?: InputMaybe<Scalars['uuid']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credits_charged?: InputMaybe<Scalars['Int']['input']>;
  envelope_breakdown?: InputMaybe<Scalars['jsonb']['input']>;
  envelope_checkpoint_stage?: InputMaybe<Scalars['String']['input']>;
  error_message?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  input?: InputMaybe<Scalars['jsonb']['input']>;
  output?: InputMaybe<Scalars['jsonb']['input']>;
  parent_run_id?: InputMaybe<Scalars['uuid']['input']>;
  pipeline_id?: InputMaybe<Scalars['uuid']['input']>;
  plan_message_id?: InputMaybe<Scalars['uuid']['input']>;
  plan_step?: InputMaybe<Scalars['String']['input']>;
  share_token?: InputMaybe<Scalars['uuid']['input']>;
  share_watermark?: InputMaybe<Scalars['Boolean']['input']>;
  started_at?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  temporal_workflow_id?: InputMaybe<Scalars['String']['input']>;
  turn_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate sum on columns */
export type Pipeline_Runs_Sum_Fields = {
  __typename?: 'pipeline_runs_sum_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Int']['output']>;
  credits_charged?: Maybe<Scalars['Int']['output']>;
};

export type Pipeline_Runs_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Pipeline_Runs_Set_Input>;
  /** filter the rows which have to be updated */
  where: Pipeline_Runs_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Pipeline_Runs_Var_Pop_Fields = {
  __typename?: 'pipeline_runs_var_pop_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Pipeline_Runs_Var_Samp_Fields = {
  __typename?: 'pipeline_runs_var_samp_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Pipeline_Runs_Variance_Fields = {
  __typename?: 'pipeline_runs_variance_fields';
  agent_actual_credits_mc?: Maybe<Scalars['Float']['output']>;
  credits_charged?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "pipeline_slug_aliases" */
export type Pipeline_Slug_Aliases = {
  __typename?: 'pipeline_slug_aliases';
  /** An object relationship */
  pipeline: Pipelines;
  pipeline_slug: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

/** Boolean expression to filter rows from the table "pipeline_slug_aliases". All fields are combined with a logical 'AND'. */
export type Pipeline_Slug_Aliases_Bool_Exp = {
  _and?: InputMaybe<Array<Pipeline_Slug_Aliases_Bool_Exp>>;
  _not?: InputMaybe<Pipeline_Slug_Aliases_Bool_Exp>;
  _or?: InputMaybe<Array<Pipeline_Slug_Aliases_Bool_Exp>>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_slug?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
};

/** Ordering options when selecting data from "pipeline_slug_aliases". */
export type Pipeline_Slug_Aliases_Order_By = {
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_slug?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
};

/** select columns of table "pipeline_slug_aliases" */
export enum Pipeline_Slug_Aliases_Select_Column {
  /** column name */
  PipelineSlug = 'pipeline_slug',
  /** column name */
  Slug = 'slug'
}

/** Streaming cursor of the table "pipeline_slug_aliases" */
export type Pipeline_Slug_Aliases_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Pipeline_Slug_Aliases_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Pipeline_Slug_Aliases_Stream_Cursor_Value_Input = {
  pipeline_slug?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "pipeline_translations" */
export type Pipeline_Translations = {
  __typename?: 'pipeline_translations';
  description?: Maybe<Scalars['String']['output']>;
  form_i18n?: Maybe<Scalars['jsonb']['output']>;
  hints?: Maybe<Scalars['jsonb']['output']>;
  locale: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  pipeline: Pipelines;
  pipeline_id: Scalars['uuid']['output'];
  seo_content?: Maybe<Scalars['String']['output']>;
  seo_faq?: Maybe<Scalars['jsonb']['output']>;
  updated_at: Scalars['timestamptz']['output'];
};


/** columns and relationships of "pipeline_translations" */
export type Pipeline_TranslationsForm_I18nArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipeline_translations" */
export type Pipeline_TranslationsHintsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipeline_translations" */
export type Pipeline_TranslationsSeo_FaqArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** order by aggregate values of table "pipeline_translations" */
export type Pipeline_Translations_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Pipeline_Translations_Max_Order_By>;
  min?: InputMaybe<Pipeline_Translations_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "pipeline_translations". All fields are combined with a logical 'AND'. */
export type Pipeline_Translations_Bool_Exp = {
  _and?: InputMaybe<Array<Pipeline_Translations_Bool_Exp>>;
  _not?: InputMaybe<Pipeline_Translations_Bool_Exp>;
  _or?: InputMaybe<Array<Pipeline_Translations_Bool_Exp>>;
  description?: InputMaybe<String_Comparison_Exp>;
  form_i18n?: InputMaybe<Jsonb_Comparison_Exp>;
  hints?: InputMaybe<Jsonb_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_id?: InputMaybe<Uuid_Comparison_Exp>;
  seo_content?: InputMaybe<String_Comparison_Exp>;
  seo_faq?: InputMaybe<Jsonb_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** order by max() on columns of table "pipeline_translations" */
export type Pipeline_Translations_Max_Order_By = {
  description?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  seo_content?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "pipeline_translations" */
export type Pipeline_Translations_Min_Order_By = {
  description?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  seo_content?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "pipeline_translations". */
export type Pipeline_Translations_Order_By = {
  description?: InputMaybe<Order_By>;
  form_i18n?: InputMaybe<Order_By>;
  hints?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  seo_content?: InputMaybe<Order_By>;
  seo_faq?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "pipeline_translations" */
export enum Pipeline_Translations_Select_Column {
  /** column name */
  Description = 'description',
  /** column name */
  FormI18n = 'form_i18n',
  /** column name */
  Hints = 'hints',
  /** column name */
  Locale = 'locale',
  /** column name */
  Name = 'name',
  /** column name */
  PipelineId = 'pipeline_id',
  /** column name */
  SeoContent = 'seo_content',
  /** column name */
  SeoFaq = 'seo_faq',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** Streaming cursor of the table "pipeline_translations" */
export type Pipeline_Translations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Pipeline_Translations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Pipeline_Translations_Stream_Cursor_Value_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  form_i18n?: InputMaybe<Scalars['jsonb']['input']>;
  hints?: InputMaybe<Scalars['jsonb']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  pipeline_id?: InputMaybe<Scalars['uuid']['input']>;
  seo_content?: InputMaybe<Scalars['String']['input']>;
  seo_faq?: InputMaybe<Scalars['jsonb']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** columns and relationships of "pipelines" */
export type Pipelines = {
  __typename?: 'pipelines';
  api_only: Scalars['Boolean']['output'];
  cancellable: Scalars['Boolean']['output'];
  category: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  hints: Scalars['jsonb']['output'];
  icon_url?: Maybe<Scalars['String']['output']>;
  id: Scalars['uuid']['output'];
  input_schema: Scalars['jsonb']['output'];
  internal: Scalars['Boolean']['output'];
  is_active: Scalars['Boolean']['output'];
  models: Array<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  output_schema: Scalars['jsonb']['output'];
  /** An array relationship */
  parameter_aliases: Array<Pipeline_Parameter_Aliases>;
  /** An array relationship */
  pipeline_models: Array<Pipeline_Models>;
  preview_url?: Maybe<Scalars['String']['output']>;
  providers: Array<Scalars['String']['output']>;
  seo_content?: Maybe<Scalars['String']['output']>;
  seo_faq?: Maybe<Scalars['jsonb']['output']>;
  /** An array relationship */
  shares: Array<Shares>;
  slug: Scalars['String']['output'];
  sort_order: Scalars['Int']['output'];
  tags: Array<Scalars['String']['output']>;
  /** An array relationship */
  translations: Array<Pipeline_Translations>;
  ui_schema: Scalars['jsonb']['output'];
};


/** columns and relationships of "pipelines" */
export type PipelinesHintsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipelines" */
export type PipelinesInput_SchemaArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipelines" */
export type PipelinesOutput_SchemaArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipelines" */
export type PipelinesParameter_AliasesArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Parameter_Aliases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Parameter_Aliases_Order_By>>;
  where?: InputMaybe<Pipeline_Parameter_Aliases_Bool_Exp>;
};


/** columns and relationships of "pipelines" */
export type PipelinesPipeline_ModelsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Models_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Models_Order_By>>;
  where?: InputMaybe<Pipeline_Models_Bool_Exp>;
};


/** columns and relationships of "pipelines" */
export type PipelinesSeo_FaqArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "pipelines" */
export type PipelinesSharesArgs = {
  distinct_on?: InputMaybe<Array<Shares_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shares_Order_By>>;
  where?: InputMaybe<Shares_Bool_Exp>;
};


/** columns and relationships of "pipelines" */
export type PipelinesTranslationsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Translations_Order_By>>;
  where?: InputMaybe<Pipeline_Translations_Bool_Exp>;
};


/** columns and relationships of "pipelines" */
export type PipelinesUi_SchemaArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "pipelines" */
export type Pipelines_Aggregate = {
  __typename?: 'pipelines_aggregate';
  aggregate?: Maybe<Pipelines_Aggregate_Fields>;
  nodes: Array<Pipelines>;
};

/** aggregate fields of "pipelines" */
export type Pipelines_Aggregate_Fields = {
  __typename?: 'pipelines_aggregate_fields';
  avg?: Maybe<Pipelines_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Pipelines_Max_Fields>;
  min?: Maybe<Pipelines_Min_Fields>;
  stddev?: Maybe<Pipelines_Stddev_Fields>;
  stddev_pop?: Maybe<Pipelines_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Pipelines_Stddev_Samp_Fields>;
  sum?: Maybe<Pipelines_Sum_Fields>;
  var_pop?: Maybe<Pipelines_Var_Pop_Fields>;
  var_samp?: Maybe<Pipelines_Var_Samp_Fields>;
  variance?: Maybe<Pipelines_Variance_Fields>;
};


/** aggregate fields of "pipelines" */
export type Pipelines_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Pipelines_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Pipelines_Avg_Fields = {
  __typename?: 'pipelines_avg_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "pipelines". All fields are combined with a logical 'AND'. */
export type Pipelines_Bool_Exp = {
  _and?: InputMaybe<Array<Pipelines_Bool_Exp>>;
  _not?: InputMaybe<Pipelines_Bool_Exp>;
  _or?: InputMaybe<Array<Pipelines_Bool_Exp>>;
  api_only?: InputMaybe<Boolean_Comparison_Exp>;
  cancellable?: InputMaybe<Boolean_Comparison_Exp>;
  category?: InputMaybe<String_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  hints?: InputMaybe<Jsonb_Comparison_Exp>;
  icon_url?: InputMaybe<String_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  input_schema?: InputMaybe<Jsonb_Comparison_Exp>;
  internal?: InputMaybe<Boolean_Comparison_Exp>;
  is_active?: InputMaybe<Boolean_Comparison_Exp>;
  models?: InputMaybe<String_Array_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  output_schema?: InputMaybe<Jsonb_Comparison_Exp>;
  parameter_aliases?: InputMaybe<Pipeline_Parameter_Aliases_Bool_Exp>;
  pipeline_models?: InputMaybe<Pipeline_Models_Bool_Exp>;
  preview_url?: InputMaybe<String_Comparison_Exp>;
  providers?: InputMaybe<String_Array_Comparison_Exp>;
  seo_content?: InputMaybe<String_Comparison_Exp>;
  seo_faq?: InputMaybe<Jsonb_Comparison_Exp>;
  shares?: InputMaybe<Shares_Bool_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
  tags?: InputMaybe<String_Array_Comparison_Exp>;
  translations?: InputMaybe<Pipeline_Translations_Bool_Exp>;
  ui_schema?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** aggregate max on columns */
export type Pipelines_Max_Fields = {
  __typename?: 'pipelines_max_fields';
  category?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  icon_url?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  models?: Maybe<Array<Scalars['String']['output']>>;
  name?: Maybe<Scalars['String']['output']>;
  preview_url?: Maybe<Scalars['String']['output']>;
  providers?: Maybe<Array<Scalars['String']['output']>>;
  seo_content?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
};

/** aggregate min on columns */
export type Pipelines_Min_Fields = {
  __typename?: 'pipelines_min_fields';
  category?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  icon_url?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  models?: Maybe<Array<Scalars['String']['output']>>;
  name?: Maybe<Scalars['String']['output']>;
  preview_url?: Maybe<Scalars['String']['output']>;
  providers?: Maybe<Array<Scalars['String']['output']>>;
  seo_content?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
};

/** Ordering options when selecting data from "pipelines". */
export type Pipelines_Order_By = {
  api_only?: InputMaybe<Order_By>;
  cancellable?: InputMaybe<Order_By>;
  category?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  hints?: InputMaybe<Order_By>;
  icon_url?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input_schema?: InputMaybe<Order_By>;
  internal?: InputMaybe<Order_By>;
  is_active?: InputMaybe<Order_By>;
  models?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  output_schema?: InputMaybe<Order_By>;
  parameter_aliases_aggregate?: InputMaybe<Pipeline_Parameter_Aliases_Aggregate_Order_By>;
  pipeline_models_aggregate?: InputMaybe<Pipeline_Models_Aggregate_Order_By>;
  preview_url?: InputMaybe<Order_By>;
  providers?: InputMaybe<Order_By>;
  seo_content?: InputMaybe<Order_By>;
  seo_faq?: InputMaybe<Order_By>;
  shares_aggregate?: InputMaybe<Shares_Aggregate_Order_By>;
  slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
  tags?: InputMaybe<Order_By>;
  translations_aggregate?: InputMaybe<Pipeline_Translations_Aggregate_Order_By>;
  ui_schema?: InputMaybe<Order_By>;
};

/** select columns of table "pipelines" */
export enum Pipelines_Select_Column {
  /** column name */
  ApiOnly = 'api_only',
  /** column name */
  Cancellable = 'cancellable',
  /** column name */
  Category = 'category',
  /** column name */
  Description = 'description',
  /** column name */
  Hints = 'hints',
  /** column name */
  IconUrl = 'icon_url',
  /** column name */
  Id = 'id',
  /** column name */
  InputSchema = 'input_schema',
  /** column name */
  Internal = 'internal',
  /** column name */
  IsActive = 'is_active',
  /** column name */
  Models = 'models',
  /** column name */
  Name = 'name',
  /** column name */
  OutputSchema = 'output_schema',
  /** column name */
  PreviewUrl = 'preview_url',
  /** column name */
  Providers = 'providers',
  /** column name */
  SeoContent = 'seo_content',
  /** column name */
  SeoFaq = 'seo_faq',
  /** column name */
  Slug = 'slug',
  /** column name */
  SortOrder = 'sort_order',
  /** column name */
  Tags = 'tags',
  /** column name */
  UiSchema = 'ui_schema'
}

/** aggregate stddev on columns */
export type Pipelines_Stddev_Fields = {
  __typename?: 'pipelines_stddev_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Pipelines_Stddev_Pop_Fields = {
  __typename?: 'pipelines_stddev_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Pipelines_Stddev_Samp_Fields = {
  __typename?: 'pipelines_stddev_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "pipelines" */
export type Pipelines_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Pipelines_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Pipelines_Stream_Cursor_Value_Input = {
  api_only?: InputMaybe<Scalars['Boolean']['input']>;
  cancellable?: InputMaybe<Scalars['Boolean']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  hints?: InputMaybe<Scalars['jsonb']['input']>;
  icon_url?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  input_schema?: InputMaybe<Scalars['jsonb']['input']>;
  internal?: InputMaybe<Scalars['Boolean']['input']>;
  is_active?: InputMaybe<Scalars['Boolean']['input']>;
  models?: InputMaybe<Array<Scalars['String']['input']>>;
  name?: InputMaybe<Scalars['String']['input']>;
  output_schema?: InputMaybe<Scalars['jsonb']['input']>;
  preview_url?: InputMaybe<Scalars['String']['input']>;
  providers?: InputMaybe<Array<Scalars['String']['input']>>;
  seo_content?: InputMaybe<Scalars['String']['input']>;
  seo_faq?: InputMaybe<Scalars['jsonb']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  ui_schema?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate sum on columns */
export type Pipelines_Sum_Fields = {
  __typename?: 'pipelines_sum_fields';
  sort_order?: Maybe<Scalars['Int']['output']>;
};

/** aggregate var_pop on columns */
export type Pipelines_Var_Pop_Fields = {
  __typename?: 'pipelines_var_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Pipelines_Var_Samp_Fields = {
  __typename?: 'pipelines_var_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Pipelines_Variance_Fields = {
  __typename?: 'pipelines_variance_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "projects" */
export type Projects = {
  __typename?: 'projects';
  /** An object relationship */
  chat?: Maybe<Conversations>;
  chat_id?: Maybe<Scalars['uuid']['output']>;
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  size_bytes: Scalars['bigint']['output'];
  updated_at: Scalars['timestamptz']['output'];
  /** A computed field, executes function "project_view" */
  view?: Maybe<Scalars['jsonb']['output']>;
};


/** columns and relationships of "projects" */
export type ProjectsViewArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "projects" */
export type Projects_Aggregate = {
  __typename?: 'projects_aggregate';
  aggregate?: Maybe<Projects_Aggregate_Fields>;
  nodes: Array<Projects>;
};

/** aggregate fields of "projects" */
export type Projects_Aggregate_Fields = {
  __typename?: 'projects_aggregate_fields';
  avg?: Maybe<Projects_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Projects_Max_Fields>;
  min?: Maybe<Projects_Min_Fields>;
  stddev?: Maybe<Projects_Stddev_Fields>;
  stddev_pop?: Maybe<Projects_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Projects_Stddev_Samp_Fields>;
  sum?: Maybe<Projects_Sum_Fields>;
  var_pop?: Maybe<Projects_Var_Pop_Fields>;
  var_samp?: Maybe<Projects_Var_Samp_Fields>;
  variance?: Maybe<Projects_Variance_Fields>;
};


/** aggregate fields of "projects" */
export type Projects_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Projects_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Projects_Avg_Fields = {
  __typename?: 'projects_avg_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "projects". All fields are combined with a logical 'AND'. */
export type Projects_Bool_Exp = {
  _and?: InputMaybe<Array<Projects_Bool_Exp>>;
  _not?: InputMaybe<Projects_Bool_Exp>;
  _or?: InputMaybe<Array<Projects_Bool_Exp>>;
  chat?: InputMaybe<Conversations_Bool_Exp>;
  chat_id?: InputMaybe<Uuid_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  size_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  view?: InputMaybe<Jsonb_Comparison_Exp>;
};

/** aggregate max on columns */
export type Projects_Max_Fields = {
  __typename?: 'projects_max_fields';
  chat_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  size_bytes?: Maybe<Scalars['bigint']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Projects_Min_Fields = {
  __typename?: 'projects_min_fields';
  chat_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  size_bytes?: Maybe<Scalars['bigint']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "projects" */
export type Projects_Mutation_Response = {
  __typename?: 'projects_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Projects>;
};

/** Ordering options when selecting data from "projects". */
export type Projects_Order_By = {
  chat?: InputMaybe<Conversations_Order_By>;
  chat_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  size_bytes?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  view?: InputMaybe<Order_By>;
};

/** select columns of table "projects" */
export enum Projects_Select_Column {
  /** column name */
  ChatId = 'chat_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  SizeBytes = 'size_bytes',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** aggregate stddev on columns */
export type Projects_Stddev_Fields = {
  __typename?: 'projects_stddev_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Projects_Stddev_Pop_Fields = {
  __typename?: 'projects_stddev_pop_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Projects_Stddev_Samp_Fields = {
  __typename?: 'projects_stddev_samp_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "projects" */
export type Projects_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Projects_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Projects_Stream_Cursor_Value_Input = {
  chat_id?: InputMaybe<Scalars['uuid']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  size_bytes?: InputMaybe<Scalars['bigint']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Projects_Sum_Fields = {
  __typename?: 'projects_sum_fields';
  size_bytes?: Maybe<Scalars['bigint']['output']>;
};

/** aggregate var_pop on columns */
export type Projects_Var_Pop_Fields = {
  __typename?: 'projects_var_pop_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Projects_Var_Samp_Fields = {
  __typename?: 'projects_var_samp_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Projects_Variance_Fields = {
  __typename?: 'projects_variance_fields';
  size_bytes?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "providers" */
export type Providers = {
  __typename?: 'providers';
  acceptable_use_url?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  privacy_url?: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  terms_url?: Maybe<Scalars['String']['output']>;
  terms_verified_at?: Maybe<Scalars['date']['output']>;
};

/** Boolean expression to filter rows from the table "providers". All fields are combined with a logical 'AND'. */
export type Providers_Bool_Exp = {
  _and?: InputMaybe<Array<Providers_Bool_Exp>>;
  _not?: InputMaybe<Providers_Bool_Exp>;
  _or?: InputMaybe<Array<Providers_Bool_Exp>>;
  acceptable_use_url?: InputMaybe<String_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  privacy_url?: InputMaybe<String_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  terms_url?: InputMaybe<String_Comparison_Exp>;
  terms_verified_at?: InputMaybe<Date_Comparison_Exp>;
};

/** Ordering options when selecting data from "providers". */
export type Providers_Order_By = {
  acceptable_use_url?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  privacy_url?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  terms_url?: InputMaybe<Order_By>;
  terms_verified_at?: InputMaybe<Order_By>;
};

/** select columns of table "providers" */
export enum Providers_Select_Column {
  /** column name */
  AcceptableUseUrl = 'acceptable_use_url',
  /** column name */
  Label = 'label',
  /** column name */
  PrivacyUrl = 'privacy_url',
  /** column name */
  Slug = 'slug',
  /** column name */
  TermsUrl = 'terms_url',
  /** column name */
  TermsVerifiedAt = 'terms_verified_at'
}

/** Streaming cursor of the table "providers" */
export type Providers_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Providers_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Providers_Stream_Cursor_Value_Input = {
  acceptable_use_url?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  privacy_url?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  terms_url?: InputMaybe<Scalars['String']['input']>;
  terms_verified_at?: InputMaybe<Scalars['date']['input']>;
};

export type Query_Root = {
  __typename?: 'query_root';
  /** fetch data from the table: "affiliate_codes" */
  affiliate_codes: Array<Affiliate_Codes>;
  /** fetch data from the table: "affiliate_codes" using primary key columns */
  affiliate_codes_by_pk?: Maybe<Affiliate_Codes>;
  /** fetch data from the table: "affiliate_terms" */
  affiliate_terms: Array<Affiliate_Terms>;
  /** fetch data from the table: "affiliate_terms" using primary key columns */
  affiliate_terms_by_pk?: Maybe<Affiliate_Terms>;
  /** fetch data from the table: "affiliates" */
  affiliates: Array<Affiliates>;
  /** fetch data from the table: "affiliates" using primary key columns */
  affiliates_by_pk?: Maybe<Affiliates>;
  /** fetch data from the table: "asset_imports" */
  asset_imports: Array<Asset_Imports>;
  /** fetch data from the table: "asset_imports" using primary key columns */
  asset_imports_by_pk?: Maybe<Asset_Imports>;
  /** fetch data from the table: "asset_tag_counts" */
  asset_tag_counts: Array<Asset_Tag_Counts>;
  /** fetch aggregated fields from the table: "asset_tag_counts" */
  asset_tag_counts_aggregate: Asset_Tag_Counts_Aggregate;
  /** fetch data from the table: "asset_tags" */
  asset_tags: Array<Asset_Tags>;
  /** fetch aggregated fields from the table: "asset_tags" */
  asset_tags_aggregate: Asset_Tags_Aggregate;
  /** fetch data from the table: "assets" */
  assets: Array<Assets>;
  /** fetch aggregated fields from the table: "assets" */
  assets_aggregate: Assets_Aggregate;
  /** fetch data from the table: "assets" using primary key columns */
  assets_by_pk?: Maybe<Assets>;
  /** fetch data from the table: "assistant_memory" */
  assistant_memory: Array<Assistant_Memory>;
  /** fetch aggregated fields from the table: "assistant_memory" */
  assistant_memory_aggregate: Assistant_Memory_Aggregate;
  /** fetch data from the table: "assistant_memory" using primary key columns */
  assistant_memory_by_pk?: Maybe<Assistant_Memory>;
  /** fetch data from the table: "assistant_schedules" */
  assistant_schedules: Array<Assistant_Schedules>;
  /** fetch aggregated fields from the table: "assistant_schedules" */
  assistant_schedules_aggregate: Assistant_Schedules_Aggregate;
  /** fetch data from the table: "assistant_schedules" using primary key columns */
  assistant_schedules_by_pk?: Maybe<Assistant_Schedules>;
  /** fetch data from the table: "assistant_settings" */
  assistant_settings: Array<Assistant_Settings>;
  /** List available models and live credit estimates for one step of a plan waiting for confirmation, without starting a turn or calling an LLM. */
  assistant_step_models: Assistant_Step_Models_Output;
  /** fetch data from the table: "content_restrictions" */
  content_restrictions: Array<Content_Restrictions>;
  /** fetch data from the table: "content_restrictions" using primary key columns */
  content_restrictions_by_pk?: Maybe<Content_Restrictions>;
  /** fetch data from the table: "conversations" */
  conversations: Array<Conversations>;
  /** fetch aggregated fields from the table: "conversations" */
  conversations_aggregate: Conversations_Aggregate;
  /** fetch data from the table: "conversations" using primary key columns */
  conversations_by_pk?: Maybe<Conversations>;
  /** fetch data from the table: "countries" */
  countries: Array<Countries>;
  /** fetch data from the table: "countries" using primary key columns */
  countries_by_pk?: Maybe<Countries>;
  /** fetch data from the table: "credit_grants" */
  credit_grants: Array<Credit_Grants>;
  /** fetch data from the table: "credit_grants" using primary key columns */
  credit_grants_by_pk?: Maybe<Credit_Grants>;
  /** fetch data from the table: "credit_pack_translations" */
  credit_pack_translations: Array<Credit_Pack_Translations>;
  /** fetch data from the table: "credit_pack_translations" using primary key columns */
  credit_pack_translations_by_pk?: Maybe<Credit_Pack_Translations>;
  /** fetch data from the table: "credit_pack_versions" */
  credit_pack_versions: Array<Credit_Pack_Versions>;
  /** fetch data from the table: "credit_pack_versions" using primary key columns */
  credit_pack_versions_by_pk?: Maybe<Credit_Pack_Versions>;
  /** fetch data from the table: "credit_packs" */
  credit_packs: Array<Credit_Packs>;
  /** fetch data from the table: "credit_packs" using primary key columns */
  credit_packs_by_pk?: Maybe<Credit_Packs>;
  /** fetch data from the table: "crypto_payment_currencies" */
  crypto_payment_currencies: Array<Crypto_Payment_Currencies>;
  /** fetch data from the table: "crypto_payment_currencies" using primary key columns */
  crypto_payment_currencies_by_pk?: Maybe<Crypto_Payment_Currencies>;
  /** Get the currently signed-in user */
  current_user: Current_User_Output;
  /** fetch data from the table: "dispatch_blocks" */
  dispatch_blocks: Array<Dispatch_Blocks>;
  /** fetch data from the table: "dispatch_blocks" using primary key columns */
  dispatch_blocks_by_pk?: Maybe<Dispatch_Blocks>;
  /** Preview the credit cost of running a pipeline with a given input (read-only) */
  estimate_pipeline_cost?: Maybe<Estimate_Pipeline_Cost_Output>;
  /** fetch data from the table: "fx_rates" */
  fx_rates: Array<Fx_Rates>;
  /** fetch data from the table: "fx_rates" using primary key columns */
  fx_rates_by_pk?: Maybe<Fx_Rates>;
  /** Get your current credit balance */
  get_credit_balance?: Maybe<Credit_Balance_Output>;
  /** Get your credit transaction history */
  get_credit_history: Array<Credit_History_Entry>;
  /** Get your referral stats and referred users */
  get_my_referrals: Get_My_Referrals_Output;
  /** Get the status of an owned payment through its selected provider */
  get_payment_status: Payment_Output;
  /** fetch data from the table: "locales" */
  locales: Array<Locales>;
  /** fetch data from the table: "locales" using primary key columns */
  locales_by_pk?: Maybe<Locales>;
  /** fetch data from the table: "localized_product_prices" */
  localized_product_prices: Array<Localized_Product_Prices>;
  /** fetch data from the table: "message_chunks" */
  message_chunks: Array<Message_Chunks>;
  /** fetch data from the table: "message_chunks" using primary key columns */
  message_chunks_by_pk?: Maybe<Message_Chunks>;
  /** fetch data from the table: "message_ratings" */
  message_ratings: Array<Message_Ratings>;
  /** An array relationship */
  messages: Array<Messages>;
  /** An aggregate relationship */
  messages_aggregate: Messages_Aggregate;
  /** fetch data from the table: "messages" using primary key columns */
  messages_by_pk?: Maybe<Messages>;
  /** fetch data from the table: "model_capabilities" */
  model_capabilities: Array<Model_Capabilities>;
  /** fetch data from the table: "model_capabilities" using primary key columns */
  model_capabilities_by_pk?: Maybe<Model_Capabilities>;
  /** fetch data from the table: "model_content_restrictions" */
  model_content_restrictions: Array<Model_Content_Restrictions>;
  /** fetch data from the table: "model_content_restrictions" using primary key columns */
  model_content_restrictions_by_pk?: Maybe<Model_Content_Restrictions>;
  /** fetch data from the table: "model_translations" */
  model_translations: Array<Model_Translations>;
  /** fetch data from the table: "model_translations" using primary key columns */
  model_translations_by_pk?: Maybe<Model_Translations>;
  /** fetch data from the table: "models" */
  models: Array<Models>;
  /** fetch data from the table: "models" using primary key columns */
  models_by_pk?: Maybe<Models>;
  /** fetch data from the table: "notifications" */
  notifications: Array<Notifications>;
  /** fetch aggregated fields from the table: "notifications" */
  notifications_aggregate: Notifications_Aggregate;
  /** fetch data from the table: "notifications" using primary key columns */
  notifications_by_pk?: Maybe<Notifications>;
  /** fetch data from the table: "payment_provider_resolved_row" */
  payment_provider_resolved_row: Array<Payment_Provider_Resolved_Row>;
  /** fetch data from the table: "payment_providers" */
  payment_providers: Array<Payment_Providers>;
  /** fetch data from the table: "payment_providers" using primary key columns */
  payment_providers_by_pk?: Maybe<Payment_Providers>;
  /** List the current user's payments across all providers */
  payments: Array<Payment_Output>;
  /** fetch data from the table: "personal_access_tokens" */
  personal_access_tokens: Array<Personal_Access_Tokens>;
  /** fetch aggregated fields from the table: "personal_access_tokens" */
  personal_access_tokens_aggregate: Personal_Access_Tokens_Aggregate;
  /** fetch data from the table: "personal_access_tokens" using primary key columns */
  personal_access_tokens_by_pk?: Maybe<Personal_Access_Tokens>;
  /** An array relationship */
  pipeline_models: Array<Pipeline_Models>;
  /** fetch data from the table: "pipeline_models" using primary key columns */
  pipeline_models_by_pk?: Maybe<Pipeline_Models>;
  /** fetch data from the table: "pipeline_parameter_aliases" */
  pipeline_parameter_aliases: Array<Pipeline_Parameter_Aliases>;
  /** fetch data from the table: "pipeline_parameter_aliases" using primary key columns */
  pipeline_parameter_aliases_by_pk?: Maybe<Pipeline_Parameter_Aliases>;
  /** Credit pricing for pipelines */
  pipeline_pricing: Array<Pipeline_Pricing_Row>;
  /** fetch data from the table: "pipeline_runs" */
  pipeline_runs: Array<Pipeline_Runs>;
  /** fetch aggregated fields from the table: "pipeline_runs" */
  pipeline_runs_aggregate: Pipeline_Runs_Aggregate;
  /** fetch data from the table: "pipeline_runs" using primary key columns */
  pipeline_runs_by_pk?: Maybe<Pipeline_Runs>;
  /** fetch data from the table: "pipeline_slug_aliases" */
  pipeline_slug_aliases: Array<Pipeline_Slug_Aliases>;
  /** fetch data from the table: "pipeline_slug_aliases" using primary key columns */
  pipeline_slug_aliases_by_pk?: Maybe<Pipeline_Slug_Aliases>;
  /** fetch data from the table: "pipeline_translations" */
  pipeline_translations: Array<Pipeline_Translations>;
  /** fetch data from the table: "pipeline_translations" using primary key columns */
  pipeline_translations_by_pk?: Maybe<Pipeline_Translations>;
  /** fetch data from the table: "pipelines" */
  pipelines: Array<Pipelines>;
  /** fetch aggregated fields from the table: "pipelines" */
  pipelines_aggregate: Pipelines_Aggregate;
  /** fetch data from the table: "pipelines" using primary key columns */
  pipelines_by_pk?: Maybe<Pipelines>;
  /** fetch data from the table: "projects" */
  projects: Array<Projects>;
  /** fetch aggregated fields from the table: "projects" */
  projects_aggregate: Projects_Aggregate;
  /** fetch data from the table: "projects" using primary key columns */
  projects_by_pk?: Maybe<Projects>;
  /** fetch data from the table: "providers" */
  providers: Array<Providers>;
  /** fetch data from the table: "providers" using primary key columns */
  providers_by_pk?: Maybe<Providers>;
  /** execute function "resolve_payment_providers" which returns "payment_provider_resolved_row" */
  resolve_payment_providers: Array<Payment_Provider_Resolved_Row>;
  /** fetch data from the table: "share_media" */
  share_media: Array<Share_Media>;
  /** fetch data from the table: "share_media" using primary key columns */
  share_media_by_pk?: Maybe<Share_Media>;
  /** fetch data from the table: "share_translations" */
  share_translations: Array<Share_Translations>;
  /** fetch data from the table: "share_translations" using primary key columns */
  share_translations_by_pk?: Maybe<Share_Translations>;
  /** An array relationship */
  shares: Array<Shares>;
  /** fetch data from the table: "shares" using primary key columns */
  shares_by_pk?: Maybe<Shares>;
  /** fetch data from the table: "storage_tiers" */
  storage_tiers: Array<Storage_Tiers>;
  /** fetch data from the table: "storage_tiers" using primary key columns */
  storage_tiers_by_pk?: Maybe<Storage_Tiers>;
  /** fetch data from the table: "style_kits" */
  style_kits: Array<Style_Kits>;
  /** fetch aggregated fields from the table: "style_kits" */
  style_kits_aggregate: Style_Kits_Aggregate;
  /** fetch data from the table: "style_kits" using primary key columns */
  style_kits_by_pk?: Maybe<Style_Kits>;
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: Turns_Aggregate;
  /** fetch data from the table: "turns" using primary key columns */
  turns_by_pk?: Maybe<Turns>;
  /** fetch data from the table: "user_audit_events" */
  user_audit_events: Array<User_Audit_Events>;
  /** fetch aggregated fields from the table: "user_audit_events" */
  user_audit_events_aggregate: User_Audit_Events_Aggregate;
  /** fetch data from the table: "user_audit_events" using primary key columns */
  user_audit_events_by_pk?: Maybe<User_Audit_Events>;
  /** fetch data from the table: "user_credit_balance_breakdown" */
  user_credit_balance_breakdown: Array<User_Credit_Balance_Breakdown>;
  /** fetch data from the table: "user_storage_quotas" */
  user_storage_quotas: Array<User_Storage_Quotas>;
  /** fetch data from the table: "welcome_grants" */
  welcome_grants: Array<Welcome_Grants>;
  /** fetch data from the table: "welcome_grants" using primary key columns */
  welcome_grants_by_pk?: Maybe<Welcome_Grants>;
};


export type Query_RootAffiliate_CodesArgs = {
  distinct_on?: InputMaybe<Array<Affiliate_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliate_Codes_Order_By>>;
  where?: InputMaybe<Affiliate_Codes_Bool_Exp>;
};


export type Query_RootAffiliate_Codes_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAffiliate_TermsArgs = {
  distinct_on?: InputMaybe<Array<Affiliate_Terms_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliate_Terms_Order_By>>;
  where?: InputMaybe<Affiliate_Terms_Bool_Exp>;
};


export type Query_RootAffiliate_Terms_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootAffiliatesArgs = {
  distinct_on?: InputMaybe<Array<Affiliates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliates_Order_By>>;
  where?: InputMaybe<Affiliates_Bool_Exp>;
};


export type Query_RootAffiliates_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAsset_ImportsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Imports_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Imports_Order_By>>;
  where?: InputMaybe<Asset_Imports_Bool_Exp>;
};


export type Query_RootAsset_Imports_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAsset_Tag_CountsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tag_Counts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tag_Counts_Order_By>>;
  where?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
};


export type Query_RootAsset_Tag_Counts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tag_Counts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tag_Counts_Order_By>>;
  where?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
};


export type Query_RootAsset_TagsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tags_Order_By>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};


export type Query_RootAsset_Tags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tags_Order_By>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};


export type Query_RootAssetsArgs = {
  distinct_on?: InputMaybe<Array<Assets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assets_Order_By>>;
  where?: InputMaybe<Assets_Bool_Exp>;
};


export type Query_RootAssets_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Assets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assets_Order_By>>;
  where?: InputMaybe<Assets_Bool_Exp>;
};


export type Query_RootAssets_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAssistant_MemoryArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Memory_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Memory_Order_By>>;
  where?: InputMaybe<Assistant_Memory_Bool_Exp>;
};


export type Query_RootAssistant_Memory_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Memory_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Memory_Order_By>>;
  where?: InputMaybe<Assistant_Memory_Bool_Exp>;
};


export type Query_RootAssistant_Memory_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAssistant_SchedulesArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Schedules_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Schedules_Order_By>>;
  where?: InputMaybe<Assistant_Schedules_Bool_Exp>;
};


export type Query_RootAssistant_Schedules_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Schedules_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Schedules_Order_By>>;
  where?: InputMaybe<Assistant_Schedules_Bool_Exp>;
};


export type Query_RootAssistant_Schedules_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootAssistant_SettingsArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Settings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Settings_Order_By>>;
  where?: InputMaybe<Assistant_Settings_Bool_Exp>;
};


export type Query_RootAssistant_Step_ModelsArgs = {
  plan_message_id: Scalars['uuid']['input'];
  step: Scalars['String']['input'];
};


export type Query_RootContent_RestrictionsArgs = {
  distinct_on?: InputMaybe<Array<Content_Restrictions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Restrictions_Order_By>>;
  where?: InputMaybe<Content_Restrictions_Bool_Exp>;
};


export type Query_RootContent_Restrictions_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootConversationsArgs = {
  distinct_on?: InputMaybe<Array<Conversations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Conversations_Order_By>>;
  where?: InputMaybe<Conversations_Bool_Exp>;
};


export type Query_RootConversations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Conversations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Conversations_Order_By>>;
  where?: InputMaybe<Conversations_Bool_Exp>;
};


export type Query_RootConversations_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootCountriesArgs = {
  distinct_on?: InputMaybe<Array<Countries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Countries_Order_By>>;
  where?: InputMaybe<Countries_Bool_Exp>;
};


export type Query_RootCountries_By_PkArgs = {
  code: Scalars['String']['input'];
};


export type Query_RootCredit_GrantsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Grants_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Grants_Order_By>>;
  where?: InputMaybe<Credit_Grants_Bool_Exp>;
};


export type Query_RootCredit_Grants_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootCredit_Pack_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Pack_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Pack_Translations_Order_By>>;
  where?: InputMaybe<Credit_Pack_Translations_Bool_Exp>;
};


export type Query_RootCredit_Pack_Translations_By_PkArgs = {
  credit_pack_id: Scalars['uuid']['input'];
  locale: Scalars['String']['input'];
};


export type Query_RootCredit_Pack_VersionsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Pack_Versions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Pack_Versions_Order_By>>;
  where?: InputMaybe<Credit_Pack_Versions_Bool_Exp>;
};


export type Query_RootCredit_Pack_Versions_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootCredit_PacksArgs = {
  distinct_on?: InputMaybe<Array<Credit_Packs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Packs_Order_By>>;
  where?: InputMaybe<Credit_Packs_Bool_Exp>;
};


export type Query_RootCredit_Packs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootCrypto_Payment_CurrenciesArgs = {
  distinct_on?: InputMaybe<Array<Crypto_Payment_Currencies_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Crypto_Payment_Currencies_Order_By>>;
  where?: InputMaybe<Crypto_Payment_Currencies_Bool_Exp>;
};


export type Query_RootCrypto_Payment_Currencies_By_PkArgs = {
  currency_id: Scalars['String']['input'];
};


export type Query_RootDispatch_BlocksArgs = {
  distinct_on?: InputMaybe<Array<Dispatch_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Dispatch_Blocks_Order_By>>;
  where?: InputMaybe<Dispatch_Blocks_Bool_Exp>;
};


export type Query_RootDispatch_Blocks_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootEstimate_Pipeline_CostArgs = {
  input: Scalars['jsonb']['input'];
  pipeline_slug: Scalars['String']['input'];
};


export type Query_RootFx_RatesArgs = {
  distinct_on?: InputMaybe<Array<Fx_Rates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fx_Rates_Order_By>>;
  where?: InputMaybe<Fx_Rates_Bool_Exp>;
};


export type Query_RootFx_Rates_By_PkArgs = {
  currency: Scalars['String']['input'];
};


export type Query_RootGet_Payment_StatusArgs = {
  payment_id: Scalars['uuid']['input'];
  provider: Scalars['String']['input'];
};


export type Query_RootLocalesArgs = {
  distinct_on?: InputMaybe<Array<Locales_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Locales_Order_By>>;
  where?: InputMaybe<Locales_Bool_Exp>;
};


export type Query_RootLocales_By_PkArgs = {
  code: Scalars['String']['input'];
};


export type Query_RootLocalized_Product_PricesArgs = {
  distinct_on?: InputMaybe<Array<Localized_Product_Prices_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Localized_Product_Prices_Order_By>>;
  where?: InputMaybe<Localized_Product_Prices_Bool_Exp>;
};


export type Query_RootMessage_ChunksArgs = {
  distinct_on?: InputMaybe<Array<Message_Chunks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Message_Chunks_Order_By>>;
  where?: InputMaybe<Message_Chunks_Bool_Exp>;
};


export type Query_RootMessage_Chunks_By_PkArgs = {
  seq: Scalars['Int']['input'];
  turn_id: Scalars['uuid']['input'];
};


export type Query_RootMessage_RatingsArgs = {
  distinct_on?: InputMaybe<Array<Message_Ratings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Message_Ratings_Order_By>>;
  where?: InputMaybe<Message_Ratings_Bool_Exp>;
};


export type Query_RootMessagesArgs = {
  distinct_on?: InputMaybe<Array<Messages_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Messages_Order_By>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


export type Query_RootMessages_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Messages_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Messages_Order_By>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


export type Query_RootMessages_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootModel_CapabilitiesArgs = {
  distinct_on?: InputMaybe<Array<Model_Capabilities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Capabilities_Order_By>>;
  where?: InputMaybe<Model_Capabilities_Bool_Exp>;
};


export type Query_RootModel_Capabilities_By_PkArgs = {
  capability_slug: Scalars['String']['input'];
  model_slug: Scalars['String']['input'];
};


export type Query_RootModel_Content_RestrictionsArgs = {
  distinct_on?: InputMaybe<Array<Model_Content_Restrictions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Content_Restrictions_Order_By>>;
  where?: InputMaybe<Model_Content_Restrictions_Bool_Exp>;
};


export type Query_RootModel_Content_Restrictions_By_PkArgs = {
  model_slug: Scalars['String']['input'];
  restriction_slug: Scalars['String']['input'];
};


export type Query_RootModel_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Model_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Translations_Order_By>>;
  where?: InputMaybe<Model_Translations_Bool_Exp>;
};


export type Query_RootModel_Translations_By_PkArgs = {
  locale: Scalars['String']['input'];
  model_slug: Scalars['String']['input'];
};


export type Query_RootModelsArgs = {
  distinct_on?: InputMaybe<Array<Models_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Models_Order_By>>;
  where?: InputMaybe<Models_Bool_Exp>;
};


export type Query_RootModels_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootNotificationsArgs = {
  distinct_on?: InputMaybe<Array<Notifications_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notifications_Order_By>>;
  where?: InputMaybe<Notifications_Bool_Exp>;
};


export type Query_RootNotifications_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notifications_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notifications_Order_By>>;
  where?: InputMaybe<Notifications_Bool_Exp>;
};


export type Query_RootNotifications_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootPayment_Provider_Resolved_RowArgs = {
  distinct_on?: InputMaybe<Array<Payment_Provider_Resolved_Row_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payment_Provider_Resolved_Row_Order_By>>;
  where?: InputMaybe<Payment_Provider_Resolved_Row_Bool_Exp>;
};


export type Query_RootPayment_ProvidersArgs = {
  distinct_on?: InputMaybe<Array<Payment_Providers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payment_Providers_Order_By>>;
  where?: InputMaybe<Payment_Providers_Bool_Exp>;
};


export type Query_RootPayment_Providers_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootPaymentsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


export type Query_RootPersonal_Access_TokensArgs = {
  distinct_on?: InputMaybe<Array<Personal_Access_Tokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Personal_Access_Tokens_Order_By>>;
  where?: InputMaybe<Personal_Access_Tokens_Bool_Exp>;
};


export type Query_RootPersonal_Access_Tokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Personal_Access_Tokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Personal_Access_Tokens_Order_By>>;
  where?: InputMaybe<Personal_Access_Tokens_Bool_Exp>;
};


export type Query_RootPersonal_Access_Tokens_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootPipeline_ModelsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Models_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Models_Order_By>>;
  where?: InputMaybe<Pipeline_Models_Bool_Exp>;
};


export type Query_RootPipeline_Models_By_PkArgs = {
  model_slug: Scalars['String']['input'];
  pipeline_slug: Scalars['String']['input'];
};


export type Query_RootPipeline_Parameter_AliasesArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Parameter_Aliases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Parameter_Aliases_Order_By>>;
  where?: InputMaybe<Pipeline_Parameter_Aliases_Bool_Exp>;
};


export type Query_RootPipeline_Parameter_Aliases_By_PkArgs = {
  alias: Scalars['String']['input'];
  pipeline_slug: Scalars['String']['input'];
  side: Scalars['String']['input'];
};


export type Query_RootPipeline_RunsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Runs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Runs_Order_By>>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
};


export type Query_RootPipeline_Runs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Runs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Runs_Order_By>>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
};


export type Query_RootPipeline_Runs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootPipeline_Slug_AliasesArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Slug_Aliases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Slug_Aliases_Order_By>>;
  where?: InputMaybe<Pipeline_Slug_Aliases_Bool_Exp>;
};


export type Query_RootPipeline_Slug_Aliases_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootPipeline_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Translations_Order_By>>;
  where?: InputMaybe<Pipeline_Translations_Bool_Exp>;
};


export type Query_RootPipeline_Translations_By_PkArgs = {
  locale: Scalars['String']['input'];
  pipeline_id: Scalars['uuid']['input'];
};


export type Query_RootPipelinesArgs = {
  distinct_on?: InputMaybe<Array<Pipelines_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipelines_Order_By>>;
  where?: InputMaybe<Pipelines_Bool_Exp>;
};


export type Query_RootPipelines_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Pipelines_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipelines_Order_By>>;
  where?: InputMaybe<Pipelines_Bool_Exp>;
};


export type Query_RootPipelines_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootProjectsArgs = {
  distinct_on?: InputMaybe<Array<Projects_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Projects_Order_By>>;
  where?: InputMaybe<Projects_Bool_Exp>;
};


export type Query_RootProjects_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Projects_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Projects_Order_By>>;
  where?: InputMaybe<Projects_Bool_Exp>;
};


export type Query_RootProjects_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootProvidersArgs = {
  distinct_on?: InputMaybe<Array<Providers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Providers_Order_By>>;
  where?: InputMaybe<Providers_Bool_Exp>;
};


export type Query_RootProviders_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootResolve_Payment_ProvidersArgs = {
  args: Resolve_Payment_Providers_Args;
  distinct_on?: InputMaybe<Array<Payment_Provider_Resolved_Row_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payment_Provider_Resolved_Row_Order_By>>;
  where?: InputMaybe<Payment_Provider_Resolved_Row_Bool_Exp>;
};


export type Query_RootShare_MediaArgs = {
  distinct_on?: InputMaybe<Array<Share_Media_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Share_Media_Order_By>>;
  where?: InputMaybe<Share_Media_Bool_Exp>;
};


export type Query_RootShare_Media_By_PkArgs = {
  position: Scalars['Int']['input'];
  share_id: Scalars['uuid']['input'];
};


export type Query_RootShare_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Share_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Share_Translations_Order_By>>;
  where?: InputMaybe<Share_Translations_Bool_Exp>;
};


export type Query_RootShare_Translations_By_PkArgs = {
  locale: Scalars['String']['input'];
  share_id: Scalars['uuid']['input'];
};


export type Query_RootSharesArgs = {
  distinct_on?: InputMaybe<Array<Shares_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shares_Order_By>>;
  where?: InputMaybe<Shares_Bool_Exp>;
};


export type Query_RootShares_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootStorage_TiersArgs = {
  distinct_on?: InputMaybe<Array<Storage_Tiers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Storage_Tiers_Order_By>>;
  where?: InputMaybe<Storage_Tiers_Bool_Exp>;
};


export type Query_RootStorage_Tiers_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootStyle_KitsArgs = {
  distinct_on?: InputMaybe<Array<Style_Kits_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Style_Kits_Order_By>>;
  where?: InputMaybe<Style_Kits_Bool_Exp>;
};


export type Query_RootStyle_Kits_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Style_Kits_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Style_Kits_Order_By>>;
  where?: InputMaybe<Style_Kits_Bool_Exp>;
};


export type Query_RootStyle_Kits_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootTurnsArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


export type Query_RootTurns_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


export type Query_RootTurns_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootUser_Audit_EventsArgs = {
  distinct_on?: InputMaybe<Array<User_Audit_Events_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Audit_Events_Order_By>>;
  where?: InputMaybe<User_Audit_Events_Bool_Exp>;
};


export type Query_RootUser_Audit_Events_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Audit_Events_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Audit_Events_Order_By>>;
  where?: InputMaybe<User_Audit_Events_Bool_Exp>;
};


export type Query_RootUser_Audit_Events_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootUser_Credit_Balance_BreakdownArgs = {
  distinct_on?: InputMaybe<Array<User_Credit_Balance_Breakdown_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Credit_Balance_Breakdown_Order_By>>;
  where?: InputMaybe<User_Credit_Balance_Breakdown_Bool_Exp>;
};


export type Query_RootUser_Storage_QuotasArgs = {
  distinct_on?: InputMaybe<Array<User_Storage_Quotas_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Storage_Quotas_Order_By>>;
  where?: InputMaybe<User_Storage_Quotas_Bool_Exp>;
};


export type Query_RootWelcome_GrantsArgs = {
  distinct_on?: InputMaybe<Array<Welcome_Grants_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Welcome_Grants_Order_By>>;
  where?: InputMaybe<Welcome_Grants_Bool_Exp>;
};


export type Query_RootWelcome_Grants_By_PkArgs = {
  slug: Scalars['String']['input'];
};

export type Referral_Entry = {
  __typename?: 'referral_entry';
  commission_cents: Scalars['Int']['output'];
  /** Credits in the packs the person bought, refunds left out. */
  credits_bought: Scalars['Float']['output'];
  email: Scalars['String']['output'];
  name: Scalars['String']['output'];
  /** How many credit packs the person bought. */
  purchases: Scalars['Int']['output'];
  signed_up_at: Scalars['String']['output'];
  user_id: Scalars['String']['output'];
};

export type Request_Account_Deletion_Output = {
  __typename?: 'request_account_deletion_output';
  expires_at: Scalars['String']['output'];
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Request_Avatar_Upload_Output = {
  __typename?: 'request_avatar_upload_output';
  asset_url: Scalars['String']['output'];
  key: Scalars['String']['output'];
  max_size: Scalars['Int']['output'];
  success: Scalars['Boolean']['output'];
  upload_url: Scalars['String']['output'];
};

export type Request_Multipart_Upload_Output = {
  __typename?: 'request_multipart_upload_output';
  asset_url: Scalars['String']['output'];
  key: Scalars['String']['output'];
  part_size: Scalars['bigint']['output'];
  part_urls: Array<Multipart_Part_Url>;
  upload_id: Scalars['String']['output'];
};

export type Request_Upload_Output = {
  __typename?: 'request_upload_output';
  asset_url: Scalars['String']['output'];
  key: Scalars['String']['output'];
  upload_url: Scalars['String']['output'];
};

export type Resolve_Payment_Providers_Args = {
  p_country?: InputMaybe<Scalars['String']['input']>;
  p_locale?: InputMaybe<Scalars['String']['input']>;
  p_platform?: InputMaybe<Scalars['String']['input']>;
};

export type Revoke_Personal_Access_Token_Output = {
  __typename?: 'revoke_personal_access_token_output';
  revoked_at: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type Run_Pipeline_Output = {
  __typename?: 'run_pipeline_output';
  run_id: Scalars['String']['output'];
  workflow_id: Scalars['String']['output'];
};

/** columns and relationships of "share_media" */
export type Share_Media = {
  __typename?: 'share_media';
  duration_sec?: Maybe<Scalars['numeric']['output']>;
  height?: Maybe<Scalars['Int']['output']>;
  kind: Scalars['String']['output'];
  position: Scalars['Int']['output'];
  poster_url?: Maybe<Scalars['String']['output']>;
  role: Scalars['String']['output'];
  /** An object relationship */
  share: Shares;
  share_id: Scalars['uuid']['output'];
  url: Scalars['String']['output'];
  width?: Maybe<Scalars['Int']['output']>;
};

/** order by aggregate values of table "share_media" */
export type Share_Media_Aggregate_Order_By = {
  avg?: InputMaybe<Share_Media_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Share_Media_Max_Order_By>;
  min?: InputMaybe<Share_Media_Min_Order_By>;
  stddev?: InputMaybe<Share_Media_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Share_Media_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Share_Media_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Share_Media_Sum_Order_By>;
  var_pop?: InputMaybe<Share_Media_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Share_Media_Var_Samp_Order_By>;
  variance?: InputMaybe<Share_Media_Variance_Order_By>;
};

/** order by avg() on columns of table "share_media" */
export type Share_Media_Avg_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "share_media". All fields are combined with a logical 'AND'. */
export type Share_Media_Bool_Exp = {
  _and?: InputMaybe<Array<Share_Media_Bool_Exp>>;
  _not?: InputMaybe<Share_Media_Bool_Exp>;
  _or?: InputMaybe<Array<Share_Media_Bool_Exp>>;
  duration_sec?: InputMaybe<Numeric_Comparison_Exp>;
  height?: InputMaybe<Int_Comparison_Exp>;
  kind?: InputMaybe<String_Comparison_Exp>;
  position?: InputMaybe<Int_Comparison_Exp>;
  poster_url?: InputMaybe<String_Comparison_Exp>;
  role?: InputMaybe<String_Comparison_Exp>;
  share?: InputMaybe<Shares_Bool_Exp>;
  share_id?: InputMaybe<Uuid_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  width?: InputMaybe<Int_Comparison_Exp>;
};

/** order by max() on columns of table "share_media" */
export type Share_Media_Max_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  poster_url?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "share_media" */
export type Share_Media_Min_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  poster_url?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "share_media". */
export type Share_Media_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  kind?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  poster_url?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  share?: InputMaybe<Shares_Order_By>;
  share_id?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** select columns of table "share_media" */
export enum Share_Media_Select_Column {
  /** column name */
  DurationSec = 'duration_sec',
  /** column name */
  Height = 'height',
  /** column name */
  Kind = 'kind',
  /** column name */
  Position = 'position',
  /** column name */
  PosterUrl = 'poster_url',
  /** column name */
  Role = 'role',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  Url = 'url',
  /** column name */
  Width = 'width'
}

/** order by stddev() on columns of table "share_media" */
export type Share_Media_Stddev_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** order by stddev_pop() on columns of table "share_media" */
export type Share_Media_Stddev_Pop_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** order by stddev_samp() on columns of table "share_media" */
export type Share_Media_Stddev_Samp_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "share_media" */
export type Share_Media_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Share_Media_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Share_Media_Stream_Cursor_Value_Input = {
  duration_sec?: InputMaybe<Scalars['numeric']['input']>;
  height?: InputMaybe<Scalars['Int']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
  poster_url?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  width?: InputMaybe<Scalars['Int']['input']>;
};

/** order by sum() on columns of table "share_media" */
export type Share_Media_Sum_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** order by var_pop() on columns of table "share_media" */
export type Share_Media_Var_Pop_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** order by var_samp() on columns of table "share_media" */
export type Share_Media_Var_Samp_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** order by variance() on columns of table "share_media" */
export type Share_Media_Variance_Order_By = {
  duration_sec?: InputMaybe<Order_By>;
  height?: InputMaybe<Order_By>;
  position?: InputMaybe<Order_By>;
  width?: InputMaybe<Order_By>;
};

/** columns and relationships of "share_translations" */
export type Share_Translations = {
  __typename?: 'share_translations';
  caption?: Maybe<Scalars['String']['output']>;
  locale: Scalars['String']['output'];
  /** An object relationship */
  share: Shares;
  share_id: Scalars['uuid']['output'];
  title?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['timestamptz']['output'];
};

/** order by aggregate values of table "share_translations" */
export type Share_Translations_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Share_Translations_Max_Order_By>;
  min?: InputMaybe<Share_Translations_Min_Order_By>;
};

/** Boolean expression to filter rows from the table "share_translations". All fields are combined with a logical 'AND'. */
export type Share_Translations_Bool_Exp = {
  _and?: InputMaybe<Array<Share_Translations_Bool_Exp>>;
  _not?: InputMaybe<Share_Translations_Bool_Exp>;
  _or?: InputMaybe<Array<Share_Translations_Bool_Exp>>;
  caption?: InputMaybe<String_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  share?: InputMaybe<Shares_Bool_Exp>;
  share_id?: InputMaybe<Uuid_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** order by max() on columns of table "share_translations" */
export type Share_Translations_Max_Order_By = {
  caption?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "share_translations" */
export type Share_Translations_Min_Order_By = {
  caption?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  share_id?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "share_translations". */
export type Share_Translations_Order_By = {
  caption?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  share?: InputMaybe<Shares_Order_By>;
  share_id?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "share_translations" */
export enum Share_Translations_Select_Column {
  /** column name */
  Caption = 'caption',
  /** column name */
  Locale = 'locale',
  /** column name */
  ShareId = 'share_id',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** Streaming cursor of the table "share_translations" */
export type Share_Translations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Share_Translations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Share_Translations_Stream_Cursor_Value_Input = {
  caption?: InputMaybe<Scalars['String']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  share_id?: InputMaybe<Scalars['uuid']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** columns and relationships of "shares" */
export type Shares = {
  __typename?: 'shares';
  caption?: Maybe<Scalars['String']['output']>;
  ceiling_mc?: Maybe<Scalars['Int']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  content_kind?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['timestamptz']['output'];
  credits_mc?: Maybe<Scalars['Int']['output']>;
  featured_rank?: Maybe<Scalars['Int']['output']>;
  id: Scalars['uuid']['output'];
  inputs?: Maybe<Scalars['jsonb']['output']>;
  is_official?: Maybe<Scalars['Boolean']['output']>;
  locale: Scalars['String']['output'];
  /** An array relationship */
  media: Array<Share_Media>;
  /** An object relationship */
  model?: Maybe<Models>;
  model_slug?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  pipeline: Pipelines;
  pipeline_id: Scalars['uuid']['output'];
  published_at: Scalars['timestamptz']['output'];
  slug: Scalars['String']['output'];
  status: Scalars['String']['output'];
  title: Scalars['String']['output'];
  /** An array relationship */
  translations: Array<Share_Translations>;
  updated_at: Scalars['timestamptz']['output'];
  visibility: Scalars['String']['output'];
  watermark: Scalars['Boolean']['output'];
};


/** columns and relationships of "shares" */
export type SharesInputsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "shares" */
export type SharesMediaArgs = {
  distinct_on?: InputMaybe<Array<Share_Media_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Share_Media_Order_By>>;
  where?: InputMaybe<Share_Media_Bool_Exp>;
};


/** columns and relationships of "shares" */
export type SharesTranslationsArgs = {
  distinct_on?: InputMaybe<Array<Share_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Share_Translations_Order_By>>;
  where?: InputMaybe<Share_Translations_Bool_Exp>;
};

/** order by aggregate values of table "shares" */
export type Shares_Aggregate_Order_By = {
  avg?: InputMaybe<Shares_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Shares_Max_Order_By>;
  min?: InputMaybe<Shares_Min_Order_By>;
  stddev?: InputMaybe<Shares_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Shares_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Shares_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Shares_Sum_Order_By>;
  var_pop?: InputMaybe<Shares_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Shares_Var_Samp_Order_By>;
  variance?: InputMaybe<Shares_Variance_Order_By>;
};

/** order by avg() on columns of table "shares" */
export type Shares_Avg_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "shares". All fields are combined with a logical 'AND'. */
export type Shares_Bool_Exp = {
  _and?: InputMaybe<Array<Shares_Bool_Exp>>;
  _not?: InputMaybe<Shares_Bool_Exp>;
  _or?: InputMaybe<Array<Shares_Bool_Exp>>;
  caption?: InputMaybe<String_Comparison_Exp>;
  ceiling_mc?: InputMaybe<Int_Comparison_Exp>;
  content?: InputMaybe<String_Comparison_Exp>;
  content_kind?: InputMaybe<String_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  credits_mc?: InputMaybe<Int_Comparison_Exp>;
  featured_rank?: InputMaybe<Int_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  inputs?: InputMaybe<Jsonb_Comparison_Exp>;
  is_official?: InputMaybe<Boolean_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  media?: InputMaybe<Share_Media_Bool_Exp>;
  model?: InputMaybe<Models_Bool_Exp>;
  model_slug?: InputMaybe<String_Comparison_Exp>;
  pipeline?: InputMaybe<Pipelines_Bool_Exp>;
  pipeline_id?: InputMaybe<Uuid_Comparison_Exp>;
  published_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  translations?: InputMaybe<Share_Translations_Bool_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  visibility?: InputMaybe<String_Comparison_Exp>;
  watermark?: InputMaybe<Boolean_Comparison_Exp>;
};

/** order by max() on columns of table "shares" */
export type Shares_Max_Order_By = {
  caption?: InputMaybe<Order_By>;
  ceiling_mc?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  content_kind?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  published_at?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  visibility?: InputMaybe<Order_By>;
};

/** order by min() on columns of table "shares" */
export type Shares_Min_Order_By = {
  caption?: InputMaybe<Order_By>;
  ceiling_mc?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  content_kind?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  published_at?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
  visibility?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "shares". */
export type Shares_Order_By = {
  caption?: InputMaybe<Order_By>;
  ceiling_mc?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  content_kind?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  inputs?: InputMaybe<Order_By>;
  is_official?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  media_aggregate?: InputMaybe<Share_Media_Aggregate_Order_By>;
  model?: InputMaybe<Models_Order_By>;
  model_slug?: InputMaybe<Order_By>;
  pipeline?: InputMaybe<Pipelines_Order_By>;
  pipeline_id?: InputMaybe<Order_By>;
  published_at?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  translations_aggregate?: InputMaybe<Share_Translations_Aggregate_Order_By>;
  updated_at?: InputMaybe<Order_By>;
  visibility?: InputMaybe<Order_By>;
  watermark?: InputMaybe<Order_By>;
};

/** select columns of table "shares" */
export enum Shares_Select_Column {
  /** column name */
  Caption = 'caption',
  /** column name */
  CeilingMc = 'ceiling_mc',
  /** column name */
  Content = 'content',
  /** column name */
  ContentKind = 'content_kind',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  CreditsMc = 'credits_mc',
  /** column name */
  FeaturedRank = 'featured_rank',
  /** column name */
  Id = 'id',
  /** column name */
  Inputs = 'inputs',
  /** column name */
  IsOfficial = 'is_official',
  /** column name */
  Locale = 'locale',
  /** column name */
  ModelSlug = 'model_slug',
  /** column name */
  PipelineId = 'pipeline_id',
  /** column name */
  PublishedAt = 'published_at',
  /** column name */
  Slug = 'slug',
  /** column name */
  Status = 'status',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updated_at',
  /** column name */
  Visibility = 'visibility',
  /** column name */
  Watermark = 'watermark'
}

/** order by stddev() on columns of table "shares" */
export type Shares_Stddev_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** order by stddev_pop() on columns of table "shares" */
export type Shares_Stddev_Pop_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** order by stddev_samp() on columns of table "shares" */
export type Shares_Stddev_Samp_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "shares" */
export type Shares_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Shares_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Shares_Stream_Cursor_Value_Input = {
  caption?: InputMaybe<Scalars['String']['input']>;
  ceiling_mc?: InputMaybe<Scalars['Int']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  content_kind?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  credits_mc?: InputMaybe<Scalars['Int']['input']>;
  featured_rank?: InputMaybe<Scalars['Int']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  inputs?: InputMaybe<Scalars['jsonb']['input']>;
  is_official?: InputMaybe<Scalars['Boolean']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
  model_slug?: InputMaybe<Scalars['String']['input']>;
  pipeline_id?: InputMaybe<Scalars['uuid']['input']>;
  published_at?: InputMaybe<Scalars['timestamptz']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
  visibility?: InputMaybe<Scalars['String']['input']>;
  watermark?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by sum() on columns of table "shares" */
export type Shares_Sum_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** order by var_pop() on columns of table "shares" */
export type Shares_Var_Pop_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** order by var_samp() on columns of table "shares" */
export type Shares_Var_Samp_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** order by variance() on columns of table "shares" */
export type Shares_Variance_Order_By = {
  ceiling_mc?: InputMaybe<Order_By>;
  credits_mc?: InputMaybe<Order_By>;
  featured_rank?: InputMaybe<Order_By>;
};

/** Boolean expression to compare columns of type "smallint". All fields are combined with logical 'AND'. */
export type Smallint_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['smallint']['input']>;
  _gt?: InputMaybe<Scalars['smallint']['input']>;
  _gte?: InputMaybe<Scalars['smallint']['input']>;
  _in?: InputMaybe<Array<Scalars['smallint']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['smallint']['input']>;
  _lte?: InputMaybe<Scalars['smallint']['input']>;
  _neq?: InputMaybe<Scalars['smallint']['input']>;
  _nin?: InputMaybe<Array<Scalars['smallint']['input']>>;
};

/** columns and relationships of "storage_tiers" */
export type Storage_Tiers = {
  __typename?: 'storage_tiers';
  max_storage_bytes: Scalars['bigint']['output'];
  max_upload_bytes: Scalars['jsonb']['output'];
  min_purchased_mc: Scalars['bigint']['output'];
  slug: Scalars['String']['output'];
};


/** columns and relationships of "storage_tiers" */
export type Storage_TiersMax_Upload_BytesArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** Boolean expression to filter rows from the table "storage_tiers". All fields are combined with a logical 'AND'. */
export type Storage_Tiers_Bool_Exp = {
  _and?: InputMaybe<Array<Storage_Tiers_Bool_Exp>>;
  _not?: InputMaybe<Storage_Tiers_Bool_Exp>;
  _or?: InputMaybe<Array<Storage_Tiers_Bool_Exp>>;
  max_storage_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  max_upload_bytes?: InputMaybe<Jsonb_Comparison_Exp>;
  min_purchased_mc?: InputMaybe<Bigint_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
};

/** Ordering options when selecting data from "storage_tiers". */
export type Storage_Tiers_Order_By = {
  max_storage_bytes?: InputMaybe<Order_By>;
  max_upload_bytes?: InputMaybe<Order_By>;
  min_purchased_mc?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
};

/** select columns of table "storage_tiers" */
export enum Storage_Tiers_Select_Column {
  /** column name */
  MaxStorageBytes = 'max_storage_bytes',
  /** column name */
  MaxUploadBytes = 'max_upload_bytes',
  /** column name */
  MinPurchasedMc = 'min_purchased_mc',
  /** column name */
  Slug = 'slug'
}

/** Streaming cursor of the table "storage_tiers" */
export type Storage_Tiers_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Storage_Tiers_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Storage_Tiers_Stream_Cursor_Value_Input = {
  max_storage_bytes?: InputMaybe<Scalars['bigint']['input']>;
  max_upload_bytes?: InputMaybe<Scalars['jsonb']['input']>;
  min_purchased_mc?: InputMaybe<Scalars['bigint']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "style_kits" */
export type Style_Kits = {
  __typename?: 'style_kits';
  before_poster_url?: Maybe<Scalars['String']['output']>;
  before_video_url?: Maybe<Scalars['String']['output']>;
  category: Scalars['String']['output'];
  created_at: Scalars['timestamptz']['output'];
  example_slug?: Maybe<Scalars['String']['output']>;
  featured: Scalars['Boolean']['output'];
  i18n: Scalars['jsonb']['output'];
  id: Scalars['uuid']['output'];
  input_mode: Scalars['String']['output'];
  is_builtin: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  preview_poster_url?: Maybe<Scalars['String']['output']>;
  preview_video_url?: Maybe<Scalars['String']['output']>;
  prompt_hint: Scalars['String']['output'];
  reference_asset_ids: Scalars['jsonb']['output'];
  slug?: Maybe<Scalars['String']['output']>;
  sort_order: Scalars['Int']['output'];
  source_project_id?: Maybe<Scalars['uuid']['output']>;
  style_markdown: Scalars['String']['output'];
  summary: Scalars['String']['output'];
  tags: Scalars['jsonb']['output'];
  updated_at: Scalars['timestamptz']['output'];
};


/** columns and relationships of "style_kits" */
export type Style_KitsI18nArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "style_kits" */
export type Style_KitsReference_Asset_IdsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "style_kits" */
export type Style_KitsTagsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "style_kits" */
export type Style_Kits_Aggregate = {
  __typename?: 'style_kits_aggregate';
  aggregate?: Maybe<Style_Kits_Aggregate_Fields>;
  nodes: Array<Style_Kits>;
};

/** aggregate fields of "style_kits" */
export type Style_Kits_Aggregate_Fields = {
  __typename?: 'style_kits_aggregate_fields';
  avg?: Maybe<Style_Kits_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Style_Kits_Max_Fields>;
  min?: Maybe<Style_Kits_Min_Fields>;
  stddev?: Maybe<Style_Kits_Stddev_Fields>;
  stddev_pop?: Maybe<Style_Kits_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Style_Kits_Stddev_Samp_Fields>;
  sum?: Maybe<Style_Kits_Sum_Fields>;
  var_pop?: Maybe<Style_Kits_Var_Pop_Fields>;
  var_samp?: Maybe<Style_Kits_Var_Samp_Fields>;
  variance?: Maybe<Style_Kits_Variance_Fields>;
};


/** aggregate fields of "style_kits" */
export type Style_Kits_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Style_Kits_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Style_Kits_Append_Input = {
  reference_asset_ids?: InputMaybe<Scalars['jsonb']['input']>;
  tags?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate avg on columns */
export type Style_Kits_Avg_Fields = {
  __typename?: 'style_kits_avg_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "style_kits". All fields are combined with a logical 'AND'. */
export type Style_Kits_Bool_Exp = {
  _and?: InputMaybe<Array<Style_Kits_Bool_Exp>>;
  _not?: InputMaybe<Style_Kits_Bool_Exp>;
  _or?: InputMaybe<Array<Style_Kits_Bool_Exp>>;
  before_poster_url?: InputMaybe<String_Comparison_Exp>;
  before_video_url?: InputMaybe<String_Comparison_Exp>;
  category?: InputMaybe<String_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  example_slug?: InputMaybe<String_Comparison_Exp>;
  featured?: InputMaybe<Boolean_Comparison_Exp>;
  i18n?: InputMaybe<Jsonb_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  input_mode?: InputMaybe<String_Comparison_Exp>;
  is_builtin?: InputMaybe<Boolean_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  preview_poster_url?: InputMaybe<String_Comparison_Exp>;
  preview_video_url?: InputMaybe<String_Comparison_Exp>;
  prompt_hint?: InputMaybe<String_Comparison_Exp>;
  reference_asset_ids?: InputMaybe<Jsonb_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  sort_order?: InputMaybe<Int_Comparison_Exp>;
  source_project_id?: InputMaybe<Uuid_Comparison_Exp>;
  style_markdown?: InputMaybe<String_Comparison_Exp>;
  summary?: InputMaybe<String_Comparison_Exp>;
  tags?: InputMaybe<Jsonb_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "style_kits" */
export enum Style_Kits_Constraint {
  /** unique or primary key constraint on columns "slug" */
  StyleKitsBuiltinSlugIdx = 'style_kits_builtin_slug_idx',
  /** unique or primary key constraint on columns "id" */
  StyleKitsPkey = 'style_kits_pkey',
  /** unique or primary key constraint on columns "user_id" */
  StyleKitsUserNameIdx = 'style_kits_user_name_idx'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Style_Kits_Delete_At_Path_Input = {
  reference_asset_ids?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Style_Kits_Delete_Elem_Input = {
  reference_asset_ids?: InputMaybe<Scalars['Int']['input']>;
  tags?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Style_Kits_Delete_Key_Input = {
  reference_asset_ids?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Scalars['String']['input']>;
};

/** input type for inserting data into table "style_kits" */
export type Style_Kits_Insert_Input = {
  category?: InputMaybe<Scalars['String']['input']>;
  input_mode?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  prompt_hint?: InputMaybe<Scalars['String']['input']>;
  reference_asset_ids?: InputMaybe<Scalars['jsonb']['input']>;
  source_project_id?: InputMaybe<Scalars['uuid']['input']>;
  style_markdown?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate max on columns */
export type Style_Kits_Max_Fields = {
  __typename?: 'style_kits_max_fields';
  before_poster_url?: Maybe<Scalars['String']['output']>;
  before_video_url?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  example_slug?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  input_mode?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  preview_poster_url?: Maybe<Scalars['String']['output']>;
  preview_video_url?: Maybe<Scalars['String']['output']>;
  prompt_hint?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  source_project_id?: Maybe<Scalars['uuid']['output']>;
  style_markdown?: Maybe<Scalars['String']['output']>;
  summary?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Style_Kits_Min_Fields = {
  __typename?: 'style_kits_min_fields';
  before_poster_url?: Maybe<Scalars['String']['output']>;
  before_video_url?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  example_slug?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  input_mode?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  preview_poster_url?: Maybe<Scalars['String']['output']>;
  preview_video_url?: Maybe<Scalars['String']['output']>;
  prompt_hint?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  sort_order?: Maybe<Scalars['Int']['output']>;
  source_project_id?: Maybe<Scalars['uuid']['output']>;
  style_markdown?: Maybe<Scalars['String']['output']>;
  summary?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "style_kits" */
export type Style_Kits_Mutation_Response = {
  __typename?: 'style_kits_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Style_Kits>;
};

/** on_conflict condition type for table "style_kits" */
export type Style_Kits_On_Conflict = {
  constraint: Style_Kits_Constraint;
  update_columns?: Array<Style_Kits_Update_Column>;
  where?: InputMaybe<Style_Kits_Bool_Exp>;
};

/** Ordering options when selecting data from "style_kits". */
export type Style_Kits_Order_By = {
  before_poster_url?: InputMaybe<Order_By>;
  before_video_url?: InputMaybe<Order_By>;
  category?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  example_slug?: InputMaybe<Order_By>;
  featured?: InputMaybe<Order_By>;
  i18n?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input_mode?: InputMaybe<Order_By>;
  is_builtin?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  preview_poster_url?: InputMaybe<Order_By>;
  preview_video_url?: InputMaybe<Order_By>;
  prompt_hint?: InputMaybe<Order_By>;
  reference_asset_ids?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  sort_order?: InputMaybe<Order_By>;
  source_project_id?: InputMaybe<Order_By>;
  style_markdown?: InputMaybe<Order_By>;
  summary?: InputMaybe<Order_By>;
  tags?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: style_kits */
export type Style_Kits_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Style_Kits_Prepend_Input = {
  reference_asset_ids?: InputMaybe<Scalars['jsonb']['input']>;
  tags?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "style_kits" */
export enum Style_Kits_Select_Column {
  /** column name */
  BeforePosterUrl = 'before_poster_url',
  /** column name */
  BeforeVideoUrl = 'before_video_url',
  /** column name */
  Category = 'category',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  ExampleSlug = 'example_slug',
  /** column name */
  Featured = 'featured',
  /** column name */
  I18n = 'i18n',
  /** column name */
  Id = 'id',
  /** column name */
  InputMode = 'input_mode',
  /** column name */
  IsBuiltin = 'is_builtin',
  /** column name */
  Name = 'name',
  /** column name */
  PreviewPosterUrl = 'preview_poster_url',
  /** column name */
  PreviewVideoUrl = 'preview_video_url',
  /** column name */
  PromptHint = 'prompt_hint',
  /** column name */
  ReferenceAssetIds = 'reference_asset_ids',
  /** column name */
  Slug = 'slug',
  /** column name */
  SortOrder = 'sort_order',
  /** column name */
  SourceProjectId = 'source_project_id',
  /** column name */
  StyleMarkdown = 'style_markdown',
  /** column name */
  Summary = 'summary',
  /** column name */
  Tags = 'tags',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "style_kits" */
export type Style_Kits_Set_Input = {
  category?: InputMaybe<Scalars['String']['input']>;
  input_mode?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  prompt_hint?: InputMaybe<Scalars['String']['input']>;
  reference_asset_ids?: InputMaybe<Scalars['jsonb']['input']>;
  source_project_id?: InputMaybe<Scalars['uuid']['input']>;
  style_markdown?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Scalars['jsonb']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Style_Kits_Stddev_Fields = {
  __typename?: 'style_kits_stddev_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Style_Kits_Stddev_Pop_Fields = {
  __typename?: 'style_kits_stddev_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Style_Kits_Stddev_Samp_Fields = {
  __typename?: 'style_kits_stddev_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "style_kits" */
export type Style_Kits_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Style_Kits_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Style_Kits_Stream_Cursor_Value_Input = {
  before_poster_url?: InputMaybe<Scalars['String']['input']>;
  before_video_url?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  example_slug?: InputMaybe<Scalars['String']['input']>;
  featured?: InputMaybe<Scalars['Boolean']['input']>;
  i18n?: InputMaybe<Scalars['jsonb']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  input_mode?: InputMaybe<Scalars['String']['input']>;
  is_builtin?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  preview_poster_url?: InputMaybe<Scalars['String']['input']>;
  preview_video_url?: InputMaybe<Scalars['String']['input']>;
  prompt_hint?: InputMaybe<Scalars['String']['input']>;
  reference_asset_ids?: InputMaybe<Scalars['jsonb']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sort_order?: InputMaybe<Scalars['Int']['input']>;
  source_project_id?: InputMaybe<Scalars['uuid']['input']>;
  style_markdown?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Scalars['jsonb']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Style_Kits_Sum_Fields = {
  __typename?: 'style_kits_sum_fields';
  sort_order?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "style_kits" */
export enum Style_Kits_Update_Column {
  /** column name */
  Category = 'category',
  /** column name */
  InputMode = 'input_mode',
  /** column name */
  Name = 'name',
  /** column name */
  PromptHint = 'prompt_hint',
  /** column name */
  ReferenceAssetIds = 'reference_asset_ids',
  /** column name */
  SourceProjectId = 'source_project_id',
  /** column name */
  StyleMarkdown = 'style_markdown',
  /** column name */
  Summary = 'summary',
  /** column name */
  Tags = 'tags',
  /** column name */
  UpdatedAt = 'updated_at'
}

export type Style_Kits_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Style_Kits_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Style_Kits_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Style_Kits_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Style_Kits_Delete_Key_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Style_Kits_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Style_Kits_Set_Input>;
  /** filter the rows which have to be updated */
  where: Style_Kits_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Style_Kits_Var_Pop_Fields = {
  __typename?: 'style_kits_var_pop_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Style_Kits_Var_Samp_Fields = {
  __typename?: 'style_kits_var_samp_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Style_Kits_Variance_Fields = {
  __typename?: 'style_kits_variance_fields';
  sort_order?: Maybe<Scalars['Float']['output']>;
};

export type Subscription_Root = {
  __typename?: 'subscription_root';
  /** fetch data from the table: "affiliate_codes" */
  affiliate_codes: Array<Affiliate_Codes>;
  /** fetch data from the table: "affiliate_codes" using primary key columns */
  affiliate_codes_by_pk?: Maybe<Affiliate_Codes>;
  /** fetch data from the table in a streaming manner: "affiliate_codes" */
  affiliate_codes_stream: Array<Affiliate_Codes>;
  /** fetch data from the table: "affiliate_terms" */
  affiliate_terms: Array<Affiliate_Terms>;
  /** fetch data from the table: "affiliate_terms" using primary key columns */
  affiliate_terms_by_pk?: Maybe<Affiliate_Terms>;
  /** fetch data from the table in a streaming manner: "affiliate_terms" */
  affiliate_terms_stream: Array<Affiliate_Terms>;
  /** fetch data from the table: "affiliates" */
  affiliates: Array<Affiliates>;
  /** fetch data from the table: "affiliates" using primary key columns */
  affiliates_by_pk?: Maybe<Affiliates>;
  /** fetch data from the table in a streaming manner: "affiliates" */
  affiliates_stream: Array<Affiliates>;
  /** fetch data from the table: "asset_imports" */
  asset_imports: Array<Asset_Imports>;
  /** fetch data from the table: "asset_imports" using primary key columns */
  asset_imports_by_pk?: Maybe<Asset_Imports>;
  /** fetch data from the table in a streaming manner: "asset_imports" */
  asset_imports_stream: Array<Asset_Imports>;
  /** fetch data from the table: "asset_tag_counts" */
  asset_tag_counts: Array<Asset_Tag_Counts>;
  /** fetch aggregated fields from the table: "asset_tag_counts" */
  asset_tag_counts_aggregate: Asset_Tag_Counts_Aggregate;
  /** fetch data from the table in a streaming manner: "asset_tag_counts" */
  asset_tag_counts_stream: Array<Asset_Tag_Counts>;
  /** fetch data from the table: "asset_tags" */
  asset_tags: Array<Asset_Tags>;
  /** fetch aggregated fields from the table: "asset_tags" */
  asset_tags_aggregate: Asset_Tags_Aggregate;
  /** fetch data from the table in a streaming manner: "asset_tags" */
  asset_tags_stream: Array<Asset_Tags>;
  /** fetch data from the table: "assets" */
  assets: Array<Assets>;
  /** fetch aggregated fields from the table: "assets" */
  assets_aggregate: Assets_Aggregate;
  /** fetch data from the table: "assets" using primary key columns */
  assets_by_pk?: Maybe<Assets>;
  /** fetch data from the table in a streaming manner: "assets" */
  assets_stream: Array<Assets>;
  /** fetch data from the table: "assistant_memory" */
  assistant_memory: Array<Assistant_Memory>;
  /** fetch aggregated fields from the table: "assistant_memory" */
  assistant_memory_aggregate: Assistant_Memory_Aggregate;
  /** fetch data from the table: "assistant_memory" using primary key columns */
  assistant_memory_by_pk?: Maybe<Assistant_Memory>;
  /** fetch data from the table in a streaming manner: "assistant_memory" */
  assistant_memory_stream: Array<Assistant_Memory>;
  /** fetch data from the table: "assistant_schedules" */
  assistant_schedules: Array<Assistant_Schedules>;
  /** fetch aggregated fields from the table: "assistant_schedules" */
  assistant_schedules_aggregate: Assistant_Schedules_Aggregate;
  /** fetch data from the table: "assistant_schedules" using primary key columns */
  assistant_schedules_by_pk?: Maybe<Assistant_Schedules>;
  /** fetch data from the table in a streaming manner: "assistant_schedules" */
  assistant_schedules_stream: Array<Assistant_Schedules>;
  /** fetch data from the table: "assistant_settings" */
  assistant_settings: Array<Assistant_Settings>;
  /** fetch data from the table in a streaming manner: "assistant_settings" */
  assistant_settings_stream: Array<Assistant_Settings>;
  /** fetch data from the table: "content_restrictions" */
  content_restrictions: Array<Content_Restrictions>;
  /** fetch data from the table: "content_restrictions" using primary key columns */
  content_restrictions_by_pk?: Maybe<Content_Restrictions>;
  /** fetch data from the table in a streaming manner: "content_restrictions" */
  content_restrictions_stream: Array<Content_Restrictions>;
  /** fetch data from the table: "conversations" */
  conversations: Array<Conversations>;
  /** fetch aggregated fields from the table: "conversations" */
  conversations_aggregate: Conversations_Aggregate;
  /** fetch data from the table: "conversations" using primary key columns */
  conversations_by_pk?: Maybe<Conversations>;
  /** fetch data from the table in a streaming manner: "conversations" */
  conversations_stream: Array<Conversations>;
  /** fetch data from the table: "countries" */
  countries: Array<Countries>;
  /** fetch data from the table: "countries" using primary key columns */
  countries_by_pk?: Maybe<Countries>;
  /** fetch data from the table in a streaming manner: "countries" */
  countries_stream: Array<Countries>;
  /** fetch data from the table: "credit_grants" */
  credit_grants: Array<Credit_Grants>;
  /** fetch data from the table: "credit_grants" using primary key columns */
  credit_grants_by_pk?: Maybe<Credit_Grants>;
  /** fetch data from the table in a streaming manner: "credit_grants" */
  credit_grants_stream: Array<Credit_Grants>;
  /** fetch data from the table: "credit_pack_translations" */
  credit_pack_translations: Array<Credit_Pack_Translations>;
  /** fetch data from the table: "credit_pack_translations" using primary key columns */
  credit_pack_translations_by_pk?: Maybe<Credit_Pack_Translations>;
  /** fetch data from the table in a streaming manner: "credit_pack_translations" */
  credit_pack_translations_stream: Array<Credit_Pack_Translations>;
  /** fetch data from the table: "credit_pack_versions" */
  credit_pack_versions: Array<Credit_Pack_Versions>;
  /** fetch data from the table: "credit_pack_versions" using primary key columns */
  credit_pack_versions_by_pk?: Maybe<Credit_Pack_Versions>;
  /** fetch data from the table in a streaming manner: "credit_pack_versions" */
  credit_pack_versions_stream: Array<Credit_Pack_Versions>;
  /** fetch data from the table: "credit_packs" */
  credit_packs: Array<Credit_Packs>;
  /** fetch data from the table: "credit_packs" using primary key columns */
  credit_packs_by_pk?: Maybe<Credit_Packs>;
  /** fetch data from the table in a streaming manner: "credit_packs" */
  credit_packs_stream: Array<Credit_Packs>;
  /** fetch data from the table: "crypto_payment_currencies" */
  crypto_payment_currencies: Array<Crypto_Payment_Currencies>;
  /** fetch data from the table: "crypto_payment_currencies" using primary key columns */
  crypto_payment_currencies_by_pk?: Maybe<Crypto_Payment_Currencies>;
  /** fetch data from the table in a streaming manner: "crypto_payment_currencies" */
  crypto_payment_currencies_stream: Array<Crypto_Payment_Currencies>;
  /** fetch data from the table: "dispatch_blocks" */
  dispatch_blocks: Array<Dispatch_Blocks>;
  /** fetch data from the table: "dispatch_blocks" using primary key columns */
  dispatch_blocks_by_pk?: Maybe<Dispatch_Blocks>;
  /** fetch data from the table in a streaming manner: "dispatch_blocks" */
  dispatch_blocks_stream: Array<Dispatch_Blocks>;
  /** fetch data from the table: "fx_rates" */
  fx_rates: Array<Fx_Rates>;
  /** fetch data from the table: "fx_rates" using primary key columns */
  fx_rates_by_pk?: Maybe<Fx_Rates>;
  /** fetch data from the table in a streaming manner: "fx_rates" */
  fx_rates_stream: Array<Fx_Rates>;
  /** fetch data from the table: "locales" */
  locales: Array<Locales>;
  /** fetch data from the table: "locales" using primary key columns */
  locales_by_pk?: Maybe<Locales>;
  /** fetch data from the table in a streaming manner: "locales" */
  locales_stream: Array<Locales>;
  /** fetch data from the table: "localized_product_prices" */
  localized_product_prices: Array<Localized_Product_Prices>;
  /** fetch data from the table in a streaming manner: "localized_product_prices" */
  localized_product_prices_stream: Array<Localized_Product_Prices>;
  /** fetch data from the table: "message_chunks" */
  message_chunks: Array<Message_Chunks>;
  /** fetch data from the table: "message_chunks" using primary key columns */
  message_chunks_by_pk?: Maybe<Message_Chunks>;
  /** fetch data from the table in a streaming manner: "message_chunks" */
  message_chunks_stream: Array<Message_Chunks>;
  /** fetch data from the table: "message_ratings" */
  message_ratings: Array<Message_Ratings>;
  /** fetch data from the table in a streaming manner: "message_ratings" */
  message_ratings_stream: Array<Message_Ratings>;
  /** An array relationship */
  messages: Array<Messages>;
  /** An aggregate relationship */
  messages_aggregate: Messages_Aggregate;
  /** fetch data from the table: "messages" using primary key columns */
  messages_by_pk?: Maybe<Messages>;
  /** fetch data from the table in a streaming manner: "messages" */
  messages_stream: Array<Messages>;
  /** fetch data from the table: "model_capabilities" */
  model_capabilities: Array<Model_Capabilities>;
  /** fetch data from the table: "model_capabilities" using primary key columns */
  model_capabilities_by_pk?: Maybe<Model_Capabilities>;
  /** fetch data from the table in a streaming manner: "model_capabilities" */
  model_capabilities_stream: Array<Model_Capabilities>;
  /** fetch data from the table: "model_content_restrictions" */
  model_content_restrictions: Array<Model_Content_Restrictions>;
  /** fetch data from the table: "model_content_restrictions" using primary key columns */
  model_content_restrictions_by_pk?: Maybe<Model_Content_Restrictions>;
  /** fetch data from the table in a streaming manner: "model_content_restrictions" */
  model_content_restrictions_stream: Array<Model_Content_Restrictions>;
  /** fetch data from the table: "model_translations" */
  model_translations: Array<Model_Translations>;
  /** fetch data from the table: "model_translations" using primary key columns */
  model_translations_by_pk?: Maybe<Model_Translations>;
  /** fetch data from the table in a streaming manner: "model_translations" */
  model_translations_stream: Array<Model_Translations>;
  /** fetch data from the table: "models" */
  models: Array<Models>;
  /** fetch data from the table: "models" using primary key columns */
  models_by_pk?: Maybe<Models>;
  /** fetch data from the table in a streaming manner: "models" */
  models_stream: Array<Models>;
  /** fetch data from the table: "notifications" */
  notifications: Array<Notifications>;
  /** fetch aggregated fields from the table: "notifications" */
  notifications_aggregate: Notifications_Aggregate;
  /** fetch data from the table: "notifications" using primary key columns */
  notifications_by_pk?: Maybe<Notifications>;
  /** fetch data from the table in a streaming manner: "notifications" */
  notifications_stream: Array<Notifications>;
  /** fetch data from the table: "payment_provider_resolved_row" */
  payment_provider_resolved_row: Array<Payment_Provider_Resolved_Row>;
  /** fetch data from the table in a streaming manner: "payment_provider_resolved_row" */
  payment_provider_resolved_row_stream: Array<Payment_Provider_Resolved_Row>;
  /** fetch data from the table: "payment_providers" */
  payment_providers: Array<Payment_Providers>;
  /** fetch data from the table: "payment_providers" using primary key columns */
  payment_providers_by_pk?: Maybe<Payment_Providers>;
  /** fetch data from the table in a streaming manner: "payment_providers" */
  payment_providers_stream: Array<Payment_Providers>;
  /** fetch data from the table: "personal_access_tokens" */
  personal_access_tokens: Array<Personal_Access_Tokens>;
  /** fetch aggregated fields from the table: "personal_access_tokens" */
  personal_access_tokens_aggregate: Personal_Access_Tokens_Aggregate;
  /** fetch data from the table: "personal_access_tokens" using primary key columns */
  personal_access_tokens_by_pk?: Maybe<Personal_Access_Tokens>;
  /** fetch data from the table in a streaming manner: "personal_access_tokens" */
  personal_access_tokens_stream: Array<Personal_Access_Tokens>;
  /** An array relationship */
  pipeline_models: Array<Pipeline_Models>;
  /** fetch data from the table: "pipeline_models" using primary key columns */
  pipeline_models_by_pk?: Maybe<Pipeline_Models>;
  /** fetch data from the table in a streaming manner: "pipeline_models" */
  pipeline_models_stream: Array<Pipeline_Models>;
  /** fetch data from the table: "pipeline_parameter_aliases" */
  pipeline_parameter_aliases: Array<Pipeline_Parameter_Aliases>;
  /** fetch data from the table: "pipeline_parameter_aliases" using primary key columns */
  pipeline_parameter_aliases_by_pk?: Maybe<Pipeline_Parameter_Aliases>;
  /** fetch data from the table in a streaming manner: "pipeline_parameter_aliases" */
  pipeline_parameter_aliases_stream: Array<Pipeline_Parameter_Aliases>;
  /** fetch data from the table: "pipeline_runs" */
  pipeline_runs: Array<Pipeline_Runs>;
  /** fetch aggregated fields from the table: "pipeline_runs" */
  pipeline_runs_aggregate: Pipeline_Runs_Aggregate;
  /** fetch data from the table: "pipeline_runs" using primary key columns */
  pipeline_runs_by_pk?: Maybe<Pipeline_Runs>;
  /** fetch data from the table in a streaming manner: "pipeline_runs" */
  pipeline_runs_stream: Array<Pipeline_Runs>;
  /** fetch data from the table: "pipeline_slug_aliases" */
  pipeline_slug_aliases: Array<Pipeline_Slug_Aliases>;
  /** fetch data from the table: "pipeline_slug_aliases" using primary key columns */
  pipeline_slug_aliases_by_pk?: Maybe<Pipeline_Slug_Aliases>;
  /** fetch data from the table in a streaming manner: "pipeline_slug_aliases" */
  pipeline_slug_aliases_stream: Array<Pipeline_Slug_Aliases>;
  /** fetch data from the table: "pipeline_translations" */
  pipeline_translations: Array<Pipeline_Translations>;
  /** fetch data from the table: "pipeline_translations" using primary key columns */
  pipeline_translations_by_pk?: Maybe<Pipeline_Translations>;
  /** fetch data from the table in a streaming manner: "pipeline_translations" */
  pipeline_translations_stream: Array<Pipeline_Translations>;
  /** fetch data from the table: "pipelines" */
  pipelines: Array<Pipelines>;
  /** fetch aggregated fields from the table: "pipelines" */
  pipelines_aggregate: Pipelines_Aggregate;
  /** fetch data from the table: "pipelines" using primary key columns */
  pipelines_by_pk?: Maybe<Pipelines>;
  /** fetch data from the table in a streaming manner: "pipelines" */
  pipelines_stream: Array<Pipelines>;
  /** fetch data from the table: "projects" */
  projects: Array<Projects>;
  /** fetch aggregated fields from the table: "projects" */
  projects_aggregate: Projects_Aggregate;
  /** fetch data from the table: "projects" using primary key columns */
  projects_by_pk?: Maybe<Projects>;
  /** fetch data from the table in a streaming manner: "projects" */
  projects_stream: Array<Projects>;
  /** fetch data from the table: "providers" */
  providers: Array<Providers>;
  /** fetch data from the table: "providers" using primary key columns */
  providers_by_pk?: Maybe<Providers>;
  /** fetch data from the table in a streaming manner: "providers" */
  providers_stream: Array<Providers>;
  /** execute function "resolve_payment_providers" which returns "payment_provider_resolved_row" */
  resolve_payment_providers: Array<Payment_Provider_Resolved_Row>;
  /** fetch data from the table: "share_media" */
  share_media: Array<Share_Media>;
  /** fetch data from the table: "share_media" using primary key columns */
  share_media_by_pk?: Maybe<Share_Media>;
  /** fetch data from the table in a streaming manner: "share_media" */
  share_media_stream: Array<Share_Media>;
  /** fetch data from the table: "share_translations" */
  share_translations: Array<Share_Translations>;
  /** fetch data from the table: "share_translations" using primary key columns */
  share_translations_by_pk?: Maybe<Share_Translations>;
  /** fetch data from the table in a streaming manner: "share_translations" */
  share_translations_stream: Array<Share_Translations>;
  /** An array relationship */
  shares: Array<Shares>;
  /** fetch data from the table: "shares" using primary key columns */
  shares_by_pk?: Maybe<Shares>;
  /** fetch data from the table in a streaming manner: "shares" */
  shares_stream: Array<Shares>;
  /** fetch data from the table: "storage_tiers" */
  storage_tiers: Array<Storage_Tiers>;
  /** fetch data from the table: "storage_tiers" using primary key columns */
  storage_tiers_by_pk?: Maybe<Storage_Tiers>;
  /** fetch data from the table in a streaming manner: "storage_tiers" */
  storage_tiers_stream: Array<Storage_Tiers>;
  /** fetch data from the table: "style_kits" */
  style_kits: Array<Style_Kits>;
  /** fetch aggregated fields from the table: "style_kits" */
  style_kits_aggregate: Style_Kits_Aggregate;
  /** fetch data from the table: "style_kits" using primary key columns */
  style_kits_by_pk?: Maybe<Style_Kits>;
  /** fetch data from the table in a streaming manner: "style_kits" */
  style_kits_stream: Array<Style_Kits>;
  /** An array relationship */
  turns: Array<Turns>;
  /** An aggregate relationship */
  turns_aggregate: Turns_Aggregate;
  /** fetch data from the table: "turns" using primary key columns */
  turns_by_pk?: Maybe<Turns>;
  /** fetch data from the table in a streaming manner: "turns" */
  turns_stream: Array<Turns>;
  /** fetch data from the table: "user_audit_events" */
  user_audit_events: Array<User_Audit_Events>;
  /** fetch aggregated fields from the table: "user_audit_events" */
  user_audit_events_aggregate: User_Audit_Events_Aggregate;
  /** fetch data from the table: "user_audit_events" using primary key columns */
  user_audit_events_by_pk?: Maybe<User_Audit_Events>;
  /** fetch data from the table in a streaming manner: "user_audit_events" */
  user_audit_events_stream: Array<User_Audit_Events>;
  /** fetch data from the table: "user_credit_balance_breakdown" */
  user_credit_balance_breakdown: Array<User_Credit_Balance_Breakdown>;
  /** fetch data from the table in a streaming manner: "user_credit_balance_breakdown" */
  user_credit_balance_breakdown_stream: Array<User_Credit_Balance_Breakdown>;
  /** fetch data from the table: "user_storage_quotas" */
  user_storage_quotas: Array<User_Storage_Quotas>;
  /** fetch data from the table in a streaming manner: "user_storage_quotas" */
  user_storage_quotas_stream: Array<User_Storage_Quotas>;
  /** fetch data from the table: "users" */
  users: Array<Users>;
  /** fetch data from the table: "welcome_grants" */
  welcome_grants: Array<Welcome_Grants>;
  /** fetch data from the table: "welcome_grants" using primary key columns */
  welcome_grants_by_pk?: Maybe<Welcome_Grants>;
  /** fetch data from the table in a streaming manner: "welcome_grants" */
  welcome_grants_stream: Array<Welcome_Grants>;
};


export type Subscription_RootAffiliate_CodesArgs = {
  distinct_on?: InputMaybe<Array<Affiliate_Codes_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliate_Codes_Order_By>>;
  where?: InputMaybe<Affiliate_Codes_Bool_Exp>;
};


export type Subscription_RootAffiliate_Codes_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAffiliate_Codes_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Affiliate_Codes_Stream_Cursor_Input>>;
  where?: InputMaybe<Affiliate_Codes_Bool_Exp>;
};


export type Subscription_RootAffiliate_TermsArgs = {
  distinct_on?: InputMaybe<Array<Affiliate_Terms_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliate_Terms_Order_By>>;
  where?: InputMaybe<Affiliate_Terms_Bool_Exp>;
};


export type Subscription_RootAffiliate_Terms_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootAffiliate_Terms_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Affiliate_Terms_Stream_Cursor_Input>>;
  where?: InputMaybe<Affiliate_Terms_Bool_Exp>;
};


export type Subscription_RootAffiliatesArgs = {
  distinct_on?: InputMaybe<Array<Affiliates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Affiliates_Order_By>>;
  where?: InputMaybe<Affiliates_Bool_Exp>;
};


export type Subscription_RootAffiliates_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAffiliates_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Affiliates_Stream_Cursor_Input>>;
  where?: InputMaybe<Affiliates_Bool_Exp>;
};


export type Subscription_RootAsset_ImportsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Imports_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Imports_Order_By>>;
  where?: InputMaybe<Asset_Imports_Bool_Exp>;
};


export type Subscription_RootAsset_Imports_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAsset_Imports_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Asset_Imports_Stream_Cursor_Input>>;
  where?: InputMaybe<Asset_Imports_Bool_Exp>;
};


export type Subscription_RootAsset_Tag_CountsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tag_Counts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tag_Counts_Order_By>>;
  where?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
};


export type Subscription_RootAsset_Tag_Counts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tag_Counts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tag_Counts_Order_By>>;
  where?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
};


export type Subscription_RootAsset_Tag_Counts_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Asset_Tag_Counts_Stream_Cursor_Input>>;
  where?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
};


export type Subscription_RootAsset_TagsArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tags_Order_By>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};


export type Subscription_RootAsset_Tags_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Asset_Tags_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Asset_Tags_Order_By>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};


export type Subscription_RootAsset_Tags_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Asset_Tags_Stream_Cursor_Input>>;
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
};


export type Subscription_RootAssetsArgs = {
  distinct_on?: InputMaybe<Array<Assets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assets_Order_By>>;
  where?: InputMaybe<Assets_Bool_Exp>;
};


export type Subscription_RootAssets_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Assets_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assets_Order_By>>;
  where?: InputMaybe<Assets_Bool_Exp>;
};


export type Subscription_RootAssets_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAssets_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Assets_Stream_Cursor_Input>>;
  where?: InputMaybe<Assets_Bool_Exp>;
};


export type Subscription_RootAssistant_MemoryArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Memory_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Memory_Order_By>>;
  where?: InputMaybe<Assistant_Memory_Bool_Exp>;
};


export type Subscription_RootAssistant_Memory_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Memory_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Memory_Order_By>>;
  where?: InputMaybe<Assistant_Memory_Bool_Exp>;
};


export type Subscription_RootAssistant_Memory_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAssistant_Memory_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Assistant_Memory_Stream_Cursor_Input>>;
  where?: InputMaybe<Assistant_Memory_Bool_Exp>;
};


export type Subscription_RootAssistant_SchedulesArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Schedules_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Schedules_Order_By>>;
  where?: InputMaybe<Assistant_Schedules_Bool_Exp>;
};


export type Subscription_RootAssistant_Schedules_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Schedules_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Schedules_Order_By>>;
  where?: InputMaybe<Assistant_Schedules_Bool_Exp>;
};


export type Subscription_RootAssistant_Schedules_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootAssistant_Schedules_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Assistant_Schedules_Stream_Cursor_Input>>;
  where?: InputMaybe<Assistant_Schedules_Bool_Exp>;
};


export type Subscription_RootAssistant_SettingsArgs = {
  distinct_on?: InputMaybe<Array<Assistant_Settings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Assistant_Settings_Order_By>>;
  where?: InputMaybe<Assistant_Settings_Bool_Exp>;
};


export type Subscription_RootAssistant_Settings_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Assistant_Settings_Stream_Cursor_Input>>;
  where?: InputMaybe<Assistant_Settings_Bool_Exp>;
};


export type Subscription_RootContent_RestrictionsArgs = {
  distinct_on?: InputMaybe<Array<Content_Restrictions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Restrictions_Order_By>>;
  where?: InputMaybe<Content_Restrictions_Bool_Exp>;
};


export type Subscription_RootContent_Restrictions_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootContent_Restrictions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Content_Restrictions_Stream_Cursor_Input>>;
  where?: InputMaybe<Content_Restrictions_Bool_Exp>;
};


export type Subscription_RootConversationsArgs = {
  distinct_on?: InputMaybe<Array<Conversations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Conversations_Order_By>>;
  where?: InputMaybe<Conversations_Bool_Exp>;
};


export type Subscription_RootConversations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Conversations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Conversations_Order_By>>;
  where?: InputMaybe<Conversations_Bool_Exp>;
};


export type Subscription_RootConversations_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootConversations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Conversations_Stream_Cursor_Input>>;
  where?: InputMaybe<Conversations_Bool_Exp>;
};


export type Subscription_RootCountriesArgs = {
  distinct_on?: InputMaybe<Array<Countries_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Countries_Order_By>>;
  where?: InputMaybe<Countries_Bool_Exp>;
};


export type Subscription_RootCountries_By_PkArgs = {
  code: Scalars['String']['input'];
};


export type Subscription_RootCountries_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Countries_Stream_Cursor_Input>>;
  where?: InputMaybe<Countries_Bool_Exp>;
};


export type Subscription_RootCredit_GrantsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Grants_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Grants_Order_By>>;
  where?: InputMaybe<Credit_Grants_Bool_Exp>;
};


export type Subscription_RootCredit_Grants_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootCredit_Grants_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Credit_Grants_Stream_Cursor_Input>>;
  where?: InputMaybe<Credit_Grants_Bool_Exp>;
};


export type Subscription_RootCredit_Pack_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Pack_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Pack_Translations_Order_By>>;
  where?: InputMaybe<Credit_Pack_Translations_Bool_Exp>;
};


export type Subscription_RootCredit_Pack_Translations_By_PkArgs = {
  credit_pack_id: Scalars['uuid']['input'];
  locale: Scalars['String']['input'];
};


export type Subscription_RootCredit_Pack_Translations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Credit_Pack_Translations_Stream_Cursor_Input>>;
  where?: InputMaybe<Credit_Pack_Translations_Bool_Exp>;
};


export type Subscription_RootCredit_Pack_VersionsArgs = {
  distinct_on?: InputMaybe<Array<Credit_Pack_Versions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Pack_Versions_Order_By>>;
  where?: InputMaybe<Credit_Pack_Versions_Bool_Exp>;
};


export type Subscription_RootCredit_Pack_Versions_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootCredit_Pack_Versions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Credit_Pack_Versions_Stream_Cursor_Input>>;
  where?: InputMaybe<Credit_Pack_Versions_Bool_Exp>;
};


export type Subscription_RootCredit_PacksArgs = {
  distinct_on?: InputMaybe<Array<Credit_Packs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Credit_Packs_Order_By>>;
  where?: InputMaybe<Credit_Packs_Bool_Exp>;
};


export type Subscription_RootCredit_Packs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootCredit_Packs_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Credit_Packs_Stream_Cursor_Input>>;
  where?: InputMaybe<Credit_Packs_Bool_Exp>;
};


export type Subscription_RootCrypto_Payment_CurrenciesArgs = {
  distinct_on?: InputMaybe<Array<Crypto_Payment_Currencies_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Crypto_Payment_Currencies_Order_By>>;
  where?: InputMaybe<Crypto_Payment_Currencies_Bool_Exp>;
};


export type Subscription_RootCrypto_Payment_Currencies_By_PkArgs = {
  currency_id: Scalars['String']['input'];
};


export type Subscription_RootCrypto_Payment_Currencies_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Crypto_Payment_Currencies_Stream_Cursor_Input>>;
  where?: InputMaybe<Crypto_Payment_Currencies_Bool_Exp>;
};


export type Subscription_RootDispatch_BlocksArgs = {
  distinct_on?: InputMaybe<Array<Dispatch_Blocks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Dispatch_Blocks_Order_By>>;
  where?: InputMaybe<Dispatch_Blocks_Bool_Exp>;
};


export type Subscription_RootDispatch_Blocks_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootDispatch_Blocks_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Dispatch_Blocks_Stream_Cursor_Input>>;
  where?: InputMaybe<Dispatch_Blocks_Bool_Exp>;
};


export type Subscription_RootFx_RatesArgs = {
  distinct_on?: InputMaybe<Array<Fx_Rates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fx_Rates_Order_By>>;
  where?: InputMaybe<Fx_Rates_Bool_Exp>;
};


export type Subscription_RootFx_Rates_By_PkArgs = {
  currency: Scalars['String']['input'];
};


export type Subscription_RootFx_Rates_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Fx_Rates_Stream_Cursor_Input>>;
  where?: InputMaybe<Fx_Rates_Bool_Exp>;
};


export type Subscription_RootLocalesArgs = {
  distinct_on?: InputMaybe<Array<Locales_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Locales_Order_By>>;
  where?: InputMaybe<Locales_Bool_Exp>;
};


export type Subscription_RootLocales_By_PkArgs = {
  code: Scalars['String']['input'];
};


export type Subscription_RootLocales_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Locales_Stream_Cursor_Input>>;
  where?: InputMaybe<Locales_Bool_Exp>;
};


export type Subscription_RootLocalized_Product_PricesArgs = {
  distinct_on?: InputMaybe<Array<Localized_Product_Prices_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Localized_Product_Prices_Order_By>>;
  where?: InputMaybe<Localized_Product_Prices_Bool_Exp>;
};


export type Subscription_RootLocalized_Product_Prices_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Localized_Product_Prices_Stream_Cursor_Input>>;
  where?: InputMaybe<Localized_Product_Prices_Bool_Exp>;
};


export type Subscription_RootMessage_ChunksArgs = {
  distinct_on?: InputMaybe<Array<Message_Chunks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Message_Chunks_Order_By>>;
  where?: InputMaybe<Message_Chunks_Bool_Exp>;
};


export type Subscription_RootMessage_Chunks_By_PkArgs = {
  seq: Scalars['Int']['input'];
  turn_id: Scalars['uuid']['input'];
};


export type Subscription_RootMessage_Chunks_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Message_Chunks_Stream_Cursor_Input>>;
  where?: InputMaybe<Message_Chunks_Bool_Exp>;
};


export type Subscription_RootMessage_RatingsArgs = {
  distinct_on?: InputMaybe<Array<Message_Ratings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Message_Ratings_Order_By>>;
  where?: InputMaybe<Message_Ratings_Bool_Exp>;
};


export type Subscription_RootMessage_Ratings_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Message_Ratings_Stream_Cursor_Input>>;
  where?: InputMaybe<Message_Ratings_Bool_Exp>;
};


export type Subscription_RootMessagesArgs = {
  distinct_on?: InputMaybe<Array<Messages_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Messages_Order_By>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


export type Subscription_RootMessages_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Messages_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Messages_Order_By>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


export type Subscription_RootMessages_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootMessages_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Messages_Stream_Cursor_Input>>;
  where?: InputMaybe<Messages_Bool_Exp>;
};


export type Subscription_RootModel_CapabilitiesArgs = {
  distinct_on?: InputMaybe<Array<Model_Capabilities_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Capabilities_Order_By>>;
  where?: InputMaybe<Model_Capabilities_Bool_Exp>;
};


export type Subscription_RootModel_Capabilities_By_PkArgs = {
  capability_slug: Scalars['String']['input'];
  model_slug: Scalars['String']['input'];
};


export type Subscription_RootModel_Capabilities_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Model_Capabilities_Stream_Cursor_Input>>;
  where?: InputMaybe<Model_Capabilities_Bool_Exp>;
};


export type Subscription_RootModel_Content_RestrictionsArgs = {
  distinct_on?: InputMaybe<Array<Model_Content_Restrictions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Content_Restrictions_Order_By>>;
  where?: InputMaybe<Model_Content_Restrictions_Bool_Exp>;
};


export type Subscription_RootModel_Content_Restrictions_By_PkArgs = {
  model_slug: Scalars['String']['input'];
  restriction_slug: Scalars['String']['input'];
};


export type Subscription_RootModel_Content_Restrictions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Model_Content_Restrictions_Stream_Cursor_Input>>;
  where?: InputMaybe<Model_Content_Restrictions_Bool_Exp>;
};


export type Subscription_RootModel_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Model_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Model_Translations_Order_By>>;
  where?: InputMaybe<Model_Translations_Bool_Exp>;
};


export type Subscription_RootModel_Translations_By_PkArgs = {
  locale: Scalars['String']['input'];
  model_slug: Scalars['String']['input'];
};


export type Subscription_RootModel_Translations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Model_Translations_Stream_Cursor_Input>>;
  where?: InputMaybe<Model_Translations_Bool_Exp>;
};


export type Subscription_RootModelsArgs = {
  distinct_on?: InputMaybe<Array<Models_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Models_Order_By>>;
  where?: InputMaybe<Models_Bool_Exp>;
};


export type Subscription_RootModels_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootModels_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Models_Stream_Cursor_Input>>;
  where?: InputMaybe<Models_Bool_Exp>;
};


export type Subscription_RootNotificationsArgs = {
  distinct_on?: InputMaybe<Array<Notifications_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notifications_Order_By>>;
  where?: InputMaybe<Notifications_Bool_Exp>;
};


export type Subscription_RootNotifications_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Notifications_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Notifications_Order_By>>;
  where?: InputMaybe<Notifications_Bool_Exp>;
};


export type Subscription_RootNotifications_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootNotifications_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Notifications_Stream_Cursor_Input>>;
  where?: InputMaybe<Notifications_Bool_Exp>;
};


export type Subscription_RootPayment_Provider_Resolved_RowArgs = {
  distinct_on?: InputMaybe<Array<Payment_Provider_Resolved_Row_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payment_Provider_Resolved_Row_Order_By>>;
  where?: InputMaybe<Payment_Provider_Resolved_Row_Bool_Exp>;
};


export type Subscription_RootPayment_Provider_Resolved_Row_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Payment_Provider_Resolved_Row_Stream_Cursor_Input>>;
  where?: InputMaybe<Payment_Provider_Resolved_Row_Bool_Exp>;
};


export type Subscription_RootPayment_ProvidersArgs = {
  distinct_on?: InputMaybe<Array<Payment_Providers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payment_Providers_Order_By>>;
  where?: InputMaybe<Payment_Providers_Bool_Exp>;
};


export type Subscription_RootPayment_Providers_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootPayment_Providers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Payment_Providers_Stream_Cursor_Input>>;
  where?: InputMaybe<Payment_Providers_Bool_Exp>;
};


export type Subscription_RootPersonal_Access_TokensArgs = {
  distinct_on?: InputMaybe<Array<Personal_Access_Tokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Personal_Access_Tokens_Order_By>>;
  where?: InputMaybe<Personal_Access_Tokens_Bool_Exp>;
};


export type Subscription_RootPersonal_Access_Tokens_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Personal_Access_Tokens_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Personal_Access_Tokens_Order_By>>;
  where?: InputMaybe<Personal_Access_Tokens_Bool_Exp>;
};


export type Subscription_RootPersonal_Access_Tokens_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootPersonal_Access_Tokens_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Personal_Access_Tokens_Stream_Cursor_Input>>;
  where?: InputMaybe<Personal_Access_Tokens_Bool_Exp>;
};


export type Subscription_RootPipeline_ModelsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Models_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Models_Order_By>>;
  where?: InputMaybe<Pipeline_Models_Bool_Exp>;
};


export type Subscription_RootPipeline_Models_By_PkArgs = {
  model_slug: Scalars['String']['input'];
  pipeline_slug: Scalars['String']['input'];
};


export type Subscription_RootPipeline_Models_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Pipeline_Models_Stream_Cursor_Input>>;
  where?: InputMaybe<Pipeline_Models_Bool_Exp>;
};


export type Subscription_RootPipeline_Parameter_AliasesArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Parameter_Aliases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Parameter_Aliases_Order_By>>;
  where?: InputMaybe<Pipeline_Parameter_Aliases_Bool_Exp>;
};


export type Subscription_RootPipeline_Parameter_Aliases_By_PkArgs = {
  alias: Scalars['String']['input'];
  pipeline_slug: Scalars['String']['input'];
  side: Scalars['String']['input'];
};


export type Subscription_RootPipeline_Parameter_Aliases_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Pipeline_Parameter_Aliases_Stream_Cursor_Input>>;
  where?: InputMaybe<Pipeline_Parameter_Aliases_Bool_Exp>;
};


export type Subscription_RootPipeline_RunsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Runs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Runs_Order_By>>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
};


export type Subscription_RootPipeline_Runs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Runs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Runs_Order_By>>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
};


export type Subscription_RootPipeline_Runs_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootPipeline_Runs_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Pipeline_Runs_Stream_Cursor_Input>>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
};


export type Subscription_RootPipeline_Slug_AliasesArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Slug_Aliases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Slug_Aliases_Order_By>>;
  where?: InputMaybe<Pipeline_Slug_Aliases_Bool_Exp>;
};


export type Subscription_RootPipeline_Slug_Aliases_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootPipeline_Slug_Aliases_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Pipeline_Slug_Aliases_Stream_Cursor_Input>>;
  where?: InputMaybe<Pipeline_Slug_Aliases_Bool_Exp>;
};


export type Subscription_RootPipeline_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Pipeline_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipeline_Translations_Order_By>>;
  where?: InputMaybe<Pipeline_Translations_Bool_Exp>;
};


export type Subscription_RootPipeline_Translations_By_PkArgs = {
  locale: Scalars['String']['input'];
  pipeline_id: Scalars['uuid']['input'];
};


export type Subscription_RootPipeline_Translations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Pipeline_Translations_Stream_Cursor_Input>>;
  where?: InputMaybe<Pipeline_Translations_Bool_Exp>;
};


export type Subscription_RootPipelinesArgs = {
  distinct_on?: InputMaybe<Array<Pipelines_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipelines_Order_By>>;
  where?: InputMaybe<Pipelines_Bool_Exp>;
};


export type Subscription_RootPipelines_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Pipelines_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Pipelines_Order_By>>;
  where?: InputMaybe<Pipelines_Bool_Exp>;
};


export type Subscription_RootPipelines_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootPipelines_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Pipelines_Stream_Cursor_Input>>;
  where?: InputMaybe<Pipelines_Bool_Exp>;
};


export type Subscription_RootProjectsArgs = {
  distinct_on?: InputMaybe<Array<Projects_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Projects_Order_By>>;
  where?: InputMaybe<Projects_Bool_Exp>;
};


export type Subscription_RootProjects_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Projects_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Projects_Order_By>>;
  where?: InputMaybe<Projects_Bool_Exp>;
};


export type Subscription_RootProjects_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootProjects_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Projects_Stream_Cursor_Input>>;
  where?: InputMaybe<Projects_Bool_Exp>;
};


export type Subscription_RootProvidersArgs = {
  distinct_on?: InputMaybe<Array<Providers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Providers_Order_By>>;
  where?: InputMaybe<Providers_Bool_Exp>;
};


export type Subscription_RootProviders_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootProviders_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Providers_Stream_Cursor_Input>>;
  where?: InputMaybe<Providers_Bool_Exp>;
};


export type Subscription_RootResolve_Payment_ProvidersArgs = {
  args: Resolve_Payment_Providers_Args;
  distinct_on?: InputMaybe<Array<Payment_Provider_Resolved_Row_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payment_Provider_Resolved_Row_Order_By>>;
  where?: InputMaybe<Payment_Provider_Resolved_Row_Bool_Exp>;
};


export type Subscription_RootShare_MediaArgs = {
  distinct_on?: InputMaybe<Array<Share_Media_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Share_Media_Order_By>>;
  where?: InputMaybe<Share_Media_Bool_Exp>;
};


export type Subscription_RootShare_Media_By_PkArgs = {
  position: Scalars['Int']['input'];
  share_id: Scalars['uuid']['input'];
};


export type Subscription_RootShare_Media_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Share_Media_Stream_Cursor_Input>>;
  where?: InputMaybe<Share_Media_Bool_Exp>;
};


export type Subscription_RootShare_TranslationsArgs = {
  distinct_on?: InputMaybe<Array<Share_Translations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Share_Translations_Order_By>>;
  where?: InputMaybe<Share_Translations_Bool_Exp>;
};


export type Subscription_RootShare_Translations_By_PkArgs = {
  locale: Scalars['String']['input'];
  share_id: Scalars['uuid']['input'];
};


export type Subscription_RootShare_Translations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Share_Translations_Stream_Cursor_Input>>;
  where?: InputMaybe<Share_Translations_Bool_Exp>;
};


export type Subscription_RootSharesArgs = {
  distinct_on?: InputMaybe<Array<Shares_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Shares_Order_By>>;
  where?: InputMaybe<Shares_Bool_Exp>;
};


export type Subscription_RootShares_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootShares_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Shares_Stream_Cursor_Input>>;
  where?: InputMaybe<Shares_Bool_Exp>;
};


export type Subscription_RootStorage_TiersArgs = {
  distinct_on?: InputMaybe<Array<Storage_Tiers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Storage_Tiers_Order_By>>;
  where?: InputMaybe<Storage_Tiers_Bool_Exp>;
};


export type Subscription_RootStorage_Tiers_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootStorage_Tiers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Storage_Tiers_Stream_Cursor_Input>>;
  where?: InputMaybe<Storage_Tiers_Bool_Exp>;
};


export type Subscription_RootStyle_KitsArgs = {
  distinct_on?: InputMaybe<Array<Style_Kits_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Style_Kits_Order_By>>;
  where?: InputMaybe<Style_Kits_Bool_Exp>;
};


export type Subscription_RootStyle_Kits_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Style_Kits_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Style_Kits_Order_By>>;
  where?: InputMaybe<Style_Kits_Bool_Exp>;
};


export type Subscription_RootStyle_Kits_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootStyle_Kits_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Style_Kits_Stream_Cursor_Input>>;
  where?: InputMaybe<Style_Kits_Bool_Exp>;
};


export type Subscription_RootTurnsArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


export type Subscription_RootTurns_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Turns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Turns_Order_By>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


export type Subscription_RootTurns_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootTurns_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Turns_Stream_Cursor_Input>>;
  where?: InputMaybe<Turns_Bool_Exp>;
};


export type Subscription_RootUser_Audit_EventsArgs = {
  distinct_on?: InputMaybe<Array<User_Audit_Events_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Audit_Events_Order_By>>;
  where?: InputMaybe<User_Audit_Events_Bool_Exp>;
};


export type Subscription_RootUser_Audit_Events_AggregateArgs = {
  distinct_on?: InputMaybe<Array<User_Audit_Events_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Audit_Events_Order_By>>;
  where?: InputMaybe<User_Audit_Events_Bool_Exp>;
};


export type Subscription_RootUser_Audit_Events_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootUser_Audit_Events_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<User_Audit_Events_Stream_Cursor_Input>>;
  where?: InputMaybe<User_Audit_Events_Bool_Exp>;
};


export type Subscription_RootUser_Credit_Balance_BreakdownArgs = {
  distinct_on?: InputMaybe<Array<User_Credit_Balance_Breakdown_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Credit_Balance_Breakdown_Order_By>>;
  where?: InputMaybe<User_Credit_Balance_Breakdown_Bool_Exp>;
};


export type Subscription_RootUser_Credit_Balance_Breakdown_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<User_Credit_Balance_Breakdown_Stream_Cursor_Input>>;
  where?: InputMaybe<User_Credit_Balance_Breakdown_Bool_Exp>;
};


export type Subscription_RootUser_Storage_QuotasArgs = {
  distinct_on?: InputMaybe<Array<User_Storage_Quotas_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<User_Storage_Quotas_Order_By>>;
  where?: InputMaybe<User_Storage_Quotas_Bool_Exp>;
};


export type Subscription_RootUser_Storage_Quotas_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<User_Storage_Quotas_Stream_Cursor_Input>>;
  where?: InputMaybe<User_Storage_Quotas_Bool_Exp>;
};


export type Subscription_RootUsersArgs = {
  distinct_on?: InputMaybe<Array<Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Users_Order_By>>;
  where?: InputMaybe<Users_Bool_Exp>;
};


export type Subscription_RootWelcome_GrantsArgs = {
  distinct_on?: InputMaybe<Array<Welcome_Grants_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Welcome_Grants_Order_By>>;
  where?: InputMaybe<Welcome_Grants_Bool_Exp>;
};


export type Subscription_RootWelcome_Grants_By_PkArgs = {
  slug: Scalars['String']['input'];
};


export type Subscription_RootWelcome_Grants_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Welcome_Grants_Stream_Cursor_Input>>;
  where?: InputMaybe<Welcome_Grants_Bool_Exp>;
};

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type Timestamptz_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['timestamptz']['input']>;
  _gt?: InputMaybe<Scalars['timestamptz']['input']>;
  _gte?: InputMaybe<Scalars['timestamptz']['input']>;
  _in?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['timestamptz']['input']>;
  _lte?: InputMaybe<Scalars['timestamptz']['input']>;
  _neq?: InputMaybe<Scalars['timestamptz']['input']>;
  _nin?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
};

/** columns and relationships of "turns" */
export type Turns = {
  __typename?: 'turns';
  cache_read_tokens: Scalars['Int']['output'];
  cache_write_tokens: Scalars['Int']['output'];
  charged_mc: Scalars['bigint']['output'];
  /** An object relationship */
  conversation?: Maybe<Conversations>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at: Scalars['timestamptz']['output'];
  error?: Maybe<Scalars['String']['output']>;
  finished_at?: Maybe<Scalars['timestamptz']['output']>;
  id: Scalars['uuid']['output'];
  input_tokens: Scalars['Int']['output'];
  model_slug?: Maybe<Scalars['String']['output']>;
  output_tokens: Scalars['Int']['output'];
  reserved_mc: Scalars['bigint']['output'];
  schedule_id?: Maybe<Scalars['uuid']['output']>;
  scheduled_for?: Maybe<Scalars['timestamptz']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
  status: Scalars['String']['output'];
  stop_reason?: Maybe<Scalars['String']['output']>;
  trigger: Scalars['String']['output'];
};

/** aggregated selection of "turns" */
export type Turns_Aggregate = {
  __typename?: 'turns_aggregate';
  aggregate?: Maybe<Turns_Aggregate_Fields>;
  nodes: Array<Turns>;
};

export type Turns_Aggregate_Bool_Exp = {
  count?: InputMaybe<Turns_Aggregate_Bool_Exp_Count>;
};

export type Turns_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Turns_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Turns_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "turns" */
export type Turns_Aggregate_Fields = {
  __typename?: 'turns_aggregate_fields';
  avg?: Maybe<Turns_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Turns_Max_Fields>;
  min?: Maybe<Turns_Min_Fields>;
  stddev?: Maybe<Turns_Stddev_Fields>;
  stddev_pop?: Maybe<Turns_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Turns_Stddev_Samp_Fields>;
  sum?: Maybe<Turns_Sum_Fields>;
  var_pop?: Maybe<Turns_Var_Pop_Fields>;
  var_samp?: Maybe<Turns_Var_Samp_Fields>;
  variance?: Maybe<Turns_Variance_Fields>;
};


/** aggregate fields of "turns" */
export type Turns_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Turns_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "turns" */
export type Turns_Aggregate_Order_By = {
  avg?: InputMaybe<Turns_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Turns_Max_Order_By>;
  min?: InputMaybe<Turns_Min_Order_By>;
  stddev?: InputMaybe<Turns_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Turns_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Turns_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Turns_Sum_Order_By>;
  var_pop?: InputMaybe<Turns_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Turns_Var_Samp_Order_By>;
  variance?: InputMaybe<Turns_Variance_Order_By>;
};

/** aggregate avg on columns */
export type Turns_Avg_Fields = {
  __typename?: 'turns_avg_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "turns" */
export type Turns_Avg_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "turns". All fields are combined with a logical 'AND'. */
export type Turns_Bool_Exp = {
  _and?: InputMaybe<Array<Turns_Bool_Exp>>;
  _not?: InputMaybe<Turns_Bool_Exp>;
  _or?: InputMaybe<Array<Turns_Bool_Exp>>;
  cache_read_tokens?: InputMaybe<Int_Comparison_Exp>;
  cache_write_tokens?: InputMaybe<Int_Comparison_Exp>;
  charged_mc?: InputMaybe<Bigint_Comparison_Exp>;
  conversation?: InputMaybe<Conversations_Bool_Exp>;
  conversation_id?: InputMaybe<Uuid_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  error?: InputMaybe<String_Comparison_Exp>;
  finished_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  input_tokens?: InputMaybe<Int_Comparison_Exp>;
  model_slug?: InputMaybe<String_Comparison_Exp>;
  output_tokens?: InputMaybe<Int_Comparison_Exp>;
  reserved_mc?: InputMaybe<Bigint_Comparison_Exp>;
  schedule_id?: InputMaybe<Uuid_Comparison_Exp>;
  scheduled_for?: InputMaybe<Timestamptz_Comparison_Exp>;
  started_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  stop_reason?: InputMaybe<String_Comparison_Exp>;
  trigger?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type Turns_Max_Fields = {
  __typename?: 'turns_max_fields';
  cache_read_tokens?: Maybe<Scalars['Int']['output']>;
  cache_write_tokens?: Maybe<Scalars['Int']['output']>;
  charged_mc?: Maybe<Scalars['bigint']['output']>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  finished_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  input_tokens?: Maybe<Scalars['Int']['output']>;
  model_slug?: Maybe<Scalars['String']['output']>;
  output_tokens?: Maybe<Scalars['Int']['output']>;
  reserved_mc?: Maybe<Scalars['bigint']['output']>;
  schedule_id?: Maybe<Scalars['uuid']['output']>;
  scheduled_for?: Maybe<Scalars['timestamptz']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  stop_reason?: Maybe<Scalars['String']['output']>;
  trigger?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "turns" */
export type Turns_Max_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  error?: InputMaybe<Order_By>;
  finished_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
  schedule_id?: InputMaybe<Order_By>;
  scheduled_for?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  stop_reason?: InputMaybe<Order_By>;
  trigger?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Turns_Min_Fields = {
  __typename?: 'turns_min_fields';
  cache_read_tokens?: Maybe<Scalars['Int']['output']>;
  cache_write_tokens?: Maybe<Scalars['Int']['output']>;
  charged_mc?: Maybe<Scalars['bigint']['output']>;
  conversation_id?: Maybe<Scalars['uuid']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  finished_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  input_tokens?: Maybe<Scalars['Int']['output']>;
  model_slug?: Maybe<Scalars['String']['output']>;
  output_tokens?: Maybe<Scalars['Int']['output']>;
  reserved_mc?: Maybe<Scalars['bigint']['output']>;
  schedule_id?: Maybe<Scalars['uuid']['output']>;
  scheduled_for?: Maybe<Scalars['timestamptz']['output']>;
  started_at?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  stop_reason?: Maybe<Scalars['String']['output']>;
  trigger?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "turns" */
export type Turns_Min_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  error?: InputMaybe<Order_By>;
  finished_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
  schedule_id?: InputMaybe<Order_By>;
  scheduled_for?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  stop_reason?: InputMaybe<Order_By>;
  trigger?: InputMaybe<Order_By>;
};

/** Ordering options when selecting data from "turns". */
export type Turns_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  conversation?: InputMaybe<Conversations_Order_By>;
  conversation_id?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  error?: InputMaybe<Order_By>;
  finished_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  model_slug?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
  schedule_id?: InputMaybe<Order_By>;
  scheduled_for?: InputMaybe<Order_By>;
  started_at?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  stop_reason?: InputMaybe<Order_By>;
  trigger?: InputMaybe<Order_By>;
};

/** select columns of table "turns" */
export enum Turns_Select_Column {
  /** column name */
  CacheReadTokens = 'cache_read_tokens',
  /** column name */
  CacheWriteTokens = 'cache_write_tokens',
  /** column name */
  ChargedMc = 'charged_mc',
  /** column name */
  ConversationId = 'conversation_id',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Error = 'error',
  /** column name */
  FinishedAt = 'finished_at',
  /** column name */
  Id = 'id',
  /** column name */
  InputTokens = 'input_tokens',
  /** column name */
  ModelSlug = 'model_slug',
  /** column name */
  OutputTokens = 'output_tokens',
  /** column name */
  ReservedMc = 'reserved_mc',
  /** column name */
  ScheduleId = 'schedule_id',
  /** column name */
  ScheduledFor = 'scheduled_for',
  /** column name */
  StartedAt = 'started_at',
  /** column name */
  Status = 'status',
  /** column name */
  StopReason = 'stop_reason',
  /** column name */
  Trigger = 'trigger'
}

/** aggregate stddev on columns */
export type Turns_Stddev_Fields = {
  __typename?: 'turns_stddev_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "turns" */
export type Turns_Stddev_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Turns_Stddev_Pop_Fields = {
  __typename?: 'turns_stddev_pop_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "turns" */
export type Turns_Stddev_Pop_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Turns_Stddev_Samp_Fields = {
  __typename?: 'turns_stddev_samp_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "turns" */
export type Turns_Stddev_Samp_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "turns" */
export type Turns_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Turns_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Turns_Stream_Cursor_Value_Input = {
  cache_read_tokens?: InputMaybe<Scalars['Int']['input']>;
  cache_write_tokens?: InputMaybe<Scalars['Int']['input']>;
  charged_mc?: InputMaybe<Scalars['bigint']['input']>;
  conversation_id?: InputMaybe<Scalars['uuid']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  error?: InputMaybe<Scalars['String']['input']>;
  finished_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  input_tokens?: InputMaybe<Scalars['Int']['input']>;
  model_slug?: InputMaybe<Scalars['String']['input']>;
  output_tokens?: InputMaybe<Scalars['Int']['input']>;
  reserved_mc?: InputMaybe<Scalars['bigint']['input']>;
  schedule_id?: InputMaybe<Scalars['uuid']['input']>;
  scheduled_for?: InputMaybe<Scalars['timestamptz']['input']>;
  started_at?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  stop_reason?: InputMaybe<Scalars['String']['input']>;
  trigger?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Turns_Sum_Fields = {
  __typename?: 'turns_sum_fields';
  cache_read_tokens?: Maybe<Scalars['Int']['output']>;
  cache_write_tokens?: Maybe<Scalars['Int']['output']>;
  charged_mc?: Maybe<Scalars['bigint']['output']>;
  input_tokens?: Maybe<Scalars['Int']['output']>;
  output_tokens?: Maybe<Scalars['Int']['output']>;
  reserved_mc?: Maybe<Scalars['bigint']['output']>;
};

/** order by sum() on columns of table "turns" */
export type Turns_Sum_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** aggregate var_pop on columns */
export type Turns_Var_Pop_Fields = {
  __typename?: 'turns_var_pop_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "turns" */
export type Turns_Var_Pop_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Turns_Var_Samp_Fields = {
  __typename?: 'turns_var_samp_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "turns" */
export type Turns_Var_Samp_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Turns_Variance_Fields = {
  __typename?: 'turns_variance_fields';
  cache_read_tokens?: Maybe<Scalars['Float']['output']>;
  cache_write_tokens?: Maybe<Scalars['Float']['output']>;
  charged_mc?: Maybe<Scalars['Float']['output']>;
  input_tokens?: Maybe<Scalars['Float']['output']>;
  output_tokens?: Maybe<Scalars['Float']['output']>;
  reserved_mc?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "turns" */
export type Turns_Variance_Order_By = {
  cache_read_tokens?: InputMaybe<Order_By>;
  cache_write_tokens?: InputMaybe<Order_By>;
  charged_mc?: InputMaybe<Order_By>;
  input_tokens?: InputMaybe<Order_By>;
  output_tokens?: InputMaybe<Order_By>;
  reserved_mc?: InputMaybe<Order_By>;
};

/** columns and relationships of "user_audit_events" */
export type User_Audit_Events = {
  __typename?: 'user_audit_events';
  action: Scalars['String']['output'];
  actor_id?: Maybe<Scalars['uuid']['output']>;
  actor_kind: Scalars['String']['output'];
  category: Scalars['String']['output'];
  country_code?: Maybe<Scalars['String']['output']>;
  created_at: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  ip_address?: Maybe<Scalars['String']['output']>;
  metadata: Scalars['jsonb']['output'];
  /** An object relationship */
  user: Users;
  user_agent?: Maybe<Scalars['String']['output']>;
};


/** columns and relationships of "user_audit_events" */
export type User_Audit_EventsMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "user_audit_events" */
export type User_Audit_Events_Aggregate = {
  __typename?: 'user_audit_events_aggregate';
  aggregate?: Maybe<User_Audit_Events_Aggregate_Fields>;
  nodes: Array<User_Audit_Events>;
};

/** aggregate fields of "user_audit_events" */
export type User_Audit_Events_Aggregate_Fields = {
  __typename?: 'user_audit_events_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<User_Audit_Events_Max_Fields>;
  min?: Maybe<User_Audit_Events_Min_Fields>;
};


/** aggregate fields of "user_audit_events" */
export type User_Audit_Events_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<User_Audit_Events_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "user_audit_events". All fields are combined with a logical 'AND'. */
export type User_Audit_Events_Bool_Exp = {
  _and?: InputMaybe<Array<User_Audit_Events_Bool_Exp>>;
  _not?: InputMaybe<User_Audit_Events_Bool_Exp>;
  _or?: InputMaybe<Array<User_Audit_Events_Bool_Exp>>;
  action?: InputMaybe<String_Comparison_Exp>;
  actor_id?: InputMaybe<Uuid_Comparison_Exp>;
  actor_kind?: InputMaybe<String_Comparison_Exp>;
  category?: InputMaybe<String_Comparison_Exp>;
  country_code?: InputMaybe<String_Comparison_Exp>;
  created_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  ip_address?: InputMaybe<String_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  user?: InputMaybe<Users_Bool_Exp>;
  user_agent?: InputMaybe<String_Comparison_Exp>;
};

/** aggregate max on columns */
export type User_Audit_Events_Max_Fields = {
  __typename?: 'user_audit_events_max_fields';
  action?: Maybe<Scalars['String']['output']>;
  actor_id?: Maybe<Scalars['uuid']['output']>;
  actor_kind?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  country_code?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  ip_address?: Maybe<Scalars['String']['output']>;
  user_agent?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type User_Audit_Events_Min_Fields = {
  __typename?: 'user_audit_events_min_fields';
  action?: Maybe<Scalars['String']['output']>;
  actor_id?: Maybe<Scalars['uuid']['output']>;
  actor_kind?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  country_code?: Maybe<Scalars['String']['output']>;
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  ip_address?: Maybe<Scalars['String']['output']>;
  user_agent?: Maybe<Scalars['String']['output']>;
};

/** Ordering options when selecting data from "user_audit_events". */
export type User_Audit_Events_Order_By = {
  action?: InputMaybe<Order_By>;
  actor_id?: InputMaybe<Order_By>;
  actor_kind?: InputMaybe<Order_By>;
  category?: InputMaybe<Order_By>;
  country_code?: InputMaybe<Order_By>;
  created_at?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  ip_address?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  user?: InputMaybe<Users_Order_By>;
  user_agent?: InputMaybe<Order_By>;
};

/** select columns of table "user_audit_events" */
export enum User_Audit_Events_Select_Column {
  /** column name */
  Action = 'action',
  /** column name */
  ActorId = 'actor_id',
  /** column name */
  ActorKind = 'actor_kind',
  /** column name */
  Category = 'category',
  /** column name */
  CountryCode = 'country_code',
  /** column name */
  CreatedAt = 'created_at',
  /** column name */
  Id = 'id',
  /** column name */
  IpAddress = 'ip_address',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  UserAgent = 'user_agent'
}

/** Streaming cursor of the table "user_audit_events" */
export type User_Audit_Events_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: User_Audit_Events_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type User_Audit_Events_Stream_Cursor_Value_Input = {
  action?: InputMaybe<Scalars['String']['input']>;
  actor_id?: InputMaybe<Scalars['uuid']['input']>;
  actor_kind?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  country_code?: InputMaybe<Scalars['String']['input']>;
  created_at?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ip_address?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  user_agent?: InputMaybe<Scalars['String']['input']>;
};

/** columns and relationships of "user_credit_balance_breakdown" */
export type User_Credit_Balance_Breakdown = {
  __typename?: 'user_credit_balance_breakdown';
  expiring_mc?: Maybe<Scalars['bigint']['output']>;
  next_expiry_at?: Maybe<Scalars['timestamptz']['output']>;
  retry_mc?: Maybe<Scalars['bigint']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};

/** Boolean expression to filter rows from the table "user_credit_balance_breakdown". All fields are combined with a logical 'AND'. */
export type User_Credit_Balance_Breakdown_Bool_Exp = {
  _and?: InputMaybe<Array<User_Credit_Balance_Breakdown_Bool_Exp>>;
  _not?: InputMaybe<User_Credit_Balance_Breakdown_Bool_Exp>;
  _or?: InputMaybe<Array<User_Credit_Balance_Breakdown_Bool_Exp>>;
  expiring_mc?: InputMaybe<Bigint_Comparison_Exp>;
  next_expiry_at?: InputMaybe<Timestamptz_Comparison_Exp>;
  retry_mc?: InputMaybe<Bigint_Comparison_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** Ordering options when selecting data from "user_credit_balance_breakdown". */
export type User_Credit_Balance_Breakdown_Order_By = {
  expiring_mc?: InputMaybe<Order_By>;
  next_expiry_at?: InputMaybe<Order_By>;
  retry_mc?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** select columns of table "user_credit_balance_breakdown" */
export enum User_Credit_Balance_Breakdown_Select_Column {
  /** column name */
  ExpiringMc = 'expiring_mc',
  /** column name */
  NextExpiryAt = 'next_expiry_at',
  /** column name */
  RetryMc = 'retry_mc',
  /** column name */
  UserId = 'user_id'
}

/** Streaming cursor of the table "user_credit_balance_breakdown" */
export type User_Credit_Balance_Breakdown_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: User_Credit_Balance_Breakdown_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type User_Credit_Balance_Breakdown_Stream_Cursor_Value_Input = {
  expiring_mc?: InputMaybe<Scalars['bigint']['input']>;
  next_expiry_at?: InputMaybe<Scalars['timestamptz']['input']>;
  retry_mc?: InputMaybe<Scalars['bigint']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** columns and relationships of "user_storage_quotas" */
export type User_Storage_Quotas = {
  __typename?: 'user_storage_quotas';
  extra_storage_bytes?: Maybe<Scalars['bigint']['output']>;
  max_storage_bytes?: Maybe<Scalars['bigint']['output']>;
  max_upload_bytes?: Maybe<Scalars['jsonb']['output']>;
  next_tier_purchased_mc?: Maybe<Scalars['bigint']['output']>;
  next_tier_storage_bytes?: Maybe<Scalars['bigint']['output']>;
  purchased_mc?: Maybe<Scalars['bigint']['output']>;
  tier_slug?: Maybe<Scalars['String']['output']>;
  tier_storage_bytes?: Maybe<Scalars['bigint']['output']>;
  tier_until?: Maybe<Scalars['timestamptz']['output']>;
  user_id?: Maybe<Scalars['uuid']['output']>;
};


/** columns and relationships of "user_storage_quotas" */
export type User_Storage_QuotasMax_Upload_BytesArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** Boolean expression to filter rows from the table "user_storage_quotas". All fields are combined with a logical 'AND'. */
export type User_Storage_Quotas_Bool_Exp = {
  _and?: InputMaybe<Array<User_Storage_Quotas_Bool_Exp>>;
  _not?: InputMaybe<User_Storage_Quotas_Bool_Exp>;
  _or?: InputMaybe<Array<User_Storage_Quotas_Bool_Exp>>;
  extra_storage_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  max_storage_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  max_upload_bytes?: InputMaybe<Jsonb_Comparison_Exp>;
  next_tier_purchased_mc?: InputMaybe<Bigint_Comparison_Exp>;
  next_tier_storage_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  purchased_mc?: InputMaybe<Bigint_Comparison_Exp>;
  tier_slug?: InputMaybe<String_Comparison_Exp>;
  tier_storage_bytes?: InputMaybe<Bigint_Comparison_Exp>;
  tier_until?: InputMaybe<Timestamptz_Comparison_Exp>;
  user_id?: InputMaybe<Uuid_Comparison_Exp>;
};

/** Ordering options when selecting data from "user_storage_quotas". */
export type User_Storage_Quotas_Order_By = {
  extra_storage_bytes?: InputMaybe<Order_By>;
  max_storage_bytes?: InputMaybe<Order_By>;
  max_upload_bytes?: InputMaybe<Order_By>;
  next_tier_purchased_mc?: InputMaybe<Order_By>;
  next_tier_storage_bytes?: InputMaybe<Order_By>;
  purchased_mc?: InputMaybe<Order_By>;
  tier_slug?: InputMaybe<Order_By>;
  tier_storage_bytes?: InputMaybe<Order_By>;
  tier_until?: InputMaybe<Order_By>;
  user_id?: InputMaybe<Order_By>;
};

/** select columns of table "user_storage_quotas" */
export enum User_Storage_Quotas_Select_Column {
  /** column name */
  ExtraStorageBytes = 'extra_storage_bytes',
  /** column name */
  MaxStorageBytes = 'max_storage_bytes',
  /** column name */
  MaxUploadBytes = 'max_upload_bytes',
  /** column name */
  NextTierPurchasedMc = 'next_tier_purchased_mc',
  /** column name */
  NextTierStorageBytes = 'next_tier_storage_bytes',
  /** column name */
  PurchasedMc = 'purchased_mc',
  /** column name */
  TierSlug = 'tier_slug',
  /** column name */
  TierStorageBytes = 'tier_storage_bytes',
  /** column name */
  TierUntil = 'tier_until',
  /** column name */
  UserId = 'user_id'
}

/** Streaming cursor of the table "user_storage_quotas" */
export type User_Storage_Quotas_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: User_Storage_Quotas_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type User_Storage_Quotas_Stream_Cursor_Value_Input = {
  extra_storage_bytes?: InputMaybe<Scalars['bigint']['input']>;
  max_storage_bytes?: InputMaybe<Scalars['bigint']['input']>;
  max_upload_bytes?: InputMaybe<Scalars['jsonb']['input']>;
  next_tier_purchased_mc?: InputMaybe<Scalars['bigint']['input']>;
  next_tier_storage_bytes?: InputMaybe<Scalars['bigint']['input']>;
  purchased_mc?: InputMaybe<Scalars['bigint']['input']>;
  tier_slug?: InputMaybe<Scalars['String']['input']>;
  tier_storage_bytes?: InputMaybe<Scalars['bigint']['input']>;
  tier_until?: InputMaybe<Scalars['timestamptz']['input']>;
  user_id?: InputMaybe<Scalars['uuid']['input']>;
};

/** columns and relationships of "users" */
export type Users = {
  __typename?: 'users';
  country?: Maybe<Scalars['String']['output']>;
  country_source?: Maybe<Scalars['String']['output']>;
  locale?: Maybe<Scalars['String']['output']>;
  updated_at: Scalars['timestamptz']['output'];
};

/** Boolean expression to filter rows from the table "users". All fields are combined with a logical 'AND'. */
export type Users_Bool_Exp = {
  _and?: InputMaybe<Array<Users_Bool_Exp>>;
  _not?: InputMaybe<Users_Bool_Exp>;
  _or?: InputMaybe<Array<Users_Bool_Exp>>;
  country?: InputMaybe<String_Comparison_Exp>;
  country_source?: InputMaybe<String_Comparison_Exp>;
  locale?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** response of any mutation on the table "users" */
export type Users_Mutation_Response = {
  __typename?: 'users_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Users>;
};

/** Ordering options when selecting data from "users". */
export type Users_Order_By = {
  country?: InputMaybe<Order_By>;
  country_source?: InputMaybe<Order_By>;
  locale?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** select columns of table "users" */
export enum Users_Select_Column {
  /** column name */
  Country = 'country',
  /** column name */
  CountrySource = 'country_source',
  /** column name */
  Locale = 'locale',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "users" */
export type Users_Set_Input = {
  country?: InputMaybe<Scalars['String']['input']>;
  locale?: InputMaybe<Scalars['String']['input']>;
};

export type Users_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Users_Set_Input>;
  /** filter the rows which have to be updated */
  where: Users_Bool_Exp;
};

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type Uuid_Array_Comparison_Exp = {
  /** is the array contained in the given array value */
  _contained_in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  /** does the array contain the given value */
  _contains?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _eq?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _gt?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _gte?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _in?: InputMaybe<Array<Array<Scalars['uuid']['input']>>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _lte?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _neq?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _nin?: InputMaybe<Array<Array<Scalars['uuid']['input']>>>;
};

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type Uuid_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['uuid']['input']>;
  _gt?: InputMaybe<Scalars['uuid']['input']>;
  _gte?: InputMaybe<Scalars['uuid']['input']>;
  _in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['uuid']['input']>;
  _lte?: InputMaybe<Scalars['uuid']['input']>;
  _neq?: InputMaybe<Scalars['uuid']['input']>;
  _nin?: InputMaybe<Array<Scalars['uuid']['input']>>;
};

/** columns and relationships of "welcome_grants" */
export type Welcome_Grants = {
  __typename?: 'welcome_grants';
  credits_mc: Scalars['bigint']['output'];
  slug: Scalars['String']['output'];
};

/** Boolean expression to filter rows from the table "welcome_grants". All fields are combined with a logical 'AND'. */
export type Welcome_Grants_Bool_Exp = {
  _and?: InputMaybe<Array<Welcome_Grants_Bool_Exp>>;
  _not?: InputMaybe<Welcome_Grants_Bool_Exp>;
  _or?: InputMaybe<Array<Welcome_Grants_Bool_Exp>>;
  credits_mc?: InputMaybe<Bigint_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
};

/** Ordering options when selecting data from "welcome_grants". */
export type Welcome_Grants_Order_By = {
  credits_mc?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
};

/** select columns of table "welcome_grants" */
export enum Welcome_Grants_Select_Column {
  /** column name */
  CreditsMc = 'credits_mc',
  /** column name */
  Slug = 'slug'
}

/** Streaming cursor of the table "welcome_grants" */
export type Welcome_Grants_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Welcome_Grants_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Welcome_Grants_Stream_Cursor_Value_Input = {
  credits_mc?: InputMaybe<Scalars['bigint']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type ChangePasswordMutationVariables = Exact<{
  current_password: Scalars['String']['input'];
  new_password: Scalars['String']['input'];
}>;


export type ChangePasswordMutation = { __typename?: 'mutation_root', change_password: { __typename?: 'change_password_output', success: boolean, message: string } };

export type ChangeNameMutationVariables = Exact<{
  name: Scalars['String']['input'];
}>;


export type ChangeNameMutation = { __typename?: 'mutation_root', change_name: { __typename?: 'change_name_output', success: boolean, message: string, name: string } };

export type RequestAvatarUploadMutationVariables = Exact<{
  filename: Scalars['String']['input'];
  content_type: Scalars['String']['input'];
}>;


export type RequestAvatarUploadMutation = { __typename?: 'mutation_root', request_avatar_upload: { __typename?: 'request_avatar_upload_output', success: boolean, upload_url: string, asset_url: string, key: string, max_size: number } };

export type ChangeAvatarMutationVariables = Exact<{
  avatar_url: Scalars['String']['input'];
}>;


export type ChangeAvatarMutation = { __typename?: 'mutation_root', change_avatar: { __typename?: 'change_avatar_output', success: boolean, message: string, avatar_url: string } };

export type WatchAccountRegionSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type WatchAccountRegionSubscription = { __typename?: 'subscription_root', users: Array<{ __typename?: 'users', country?: string | null, country_source?: string | null, locale?: string | null }> };

export type SetAccountCountryMutationVariables = Exact<{
  country: Scalars['String']['input'];
}>;


export type SetAccountCountryMutation = { __typename?: 'mutation_root', update_users?: { __typename?: 'users_mutation_response', affected_rows: number } | null };

export type SetAccountLocaleMutationVariables = Exact<{
  locale: Scalars['String']['input'];
}>;


export type SetAccountLocaleMutation = { __typename?: 'mutation_root', update_users?: { __typename?: 'users_mutation_response', affected_rows: number } | null };

export type RequestAccountDeletionMutationVariables = Exact<{ [key: string]: never; }>;


export type RequestAccountDeletionMutation = { __typename?: 'mutation_root', request_account_deletion: { __typename?: 'request_account_deletion_output', success: boolean, message: string, expires_at: string } };

export type ConfirmAccountDeletionMutationVariables = Exact<{
  token: Scalars['String']['input'];
}>;


export type ConfirmAccountDeletionMutation = { __typename?: 'mutation_root', confirm_account_deletion: { __typename?: 'confirm_account_deletion_output', success: boolean, message: string, effective_at: string } };

export type CancelAccountDeletionMutationVariables = Exact<{ [key: string]: never; }>;


export type CancelAccountDeletionMutation = { __typename?: 'mutation_root', cancel_account_deletion: { __typename?: 'cancel_account_deletion_output', success: boolean, message: string } };

export type GetMyAffiliateCodesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMyAffiliateCodesQuery = { __typename?: 'query_root', affiliate_codes: Array<{ __typename?: 'affiliate_codes', id: any, code: string, is_primary?: boolean | null, redirect_path?: string | null, created_at?: any | null }> };

export type GetMyAffiliateQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMyAffiliateQuery = { __typename?: 'query_root', affiliates: Array<{ __typename?: 'affiliates', id: any, commission_percent?: number | null, is_active?: boolean | null, codes: Array<{ __typename?: 'affiliate_codes', id: any, code: string, is_primary?: boolean | null, redirect_path?: string | null, created_at?: any | null }> }> };

export type GetAffiliateTermsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAffiliateTermsQuery = { __typename?: 'query_root', affiliate_terms_by_pk?: { __typename?: 'affiliate_terms', commission_percent: number } | null };

export type AddAffiliateCodeMutationVariables = Exact<{
  code: Scalars['String']['input'];
  redirect_path?: InputMaybe<Scalars['String']['input']>;
}>;


export type AddAffiliateCodeMutation = { __typename?: 'mutation_root', add_affiliate_code: { __typename?: 'add_affiliate_code_output', success: boolean, code_id: string } };

export type EnsureAffiliateMutationVariables = Exact<{ [key: string]: never; }>;


export type EnsureAffiliateMutation = { __typename?: 'mutation_root', ensure_affiliate: { __typename?: 'ensure_affiliate_output', success: boolean, affiliate_id: string } };

export type GetMyReferralsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMyReferralsQuery = { __typename?: 'query_root', get_my_referrals: { __typename?: 'get_my_referrals_output', total_referrals: number, active_referrals: number, total_commission_cents: number, referrals: Array<{ __typename?: 'referral_entry', user_id: string, email: string, name: string, signed_up_at: string, purchases: number, credits_bought: number, commission_cents: number }> } };

export type GetMyStorageUsageQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMyStorageUsageQuery = { __typename?: 'query_root', assets_aggregate: { __typename?: 'assets_aggregate', aggregate?: { __typename?: 'assets_aggregate_fields', count: number, sum?: { __typename?: 'assets_sum_fields', size_bytes?: any | null } | null } | null }, projects_aggregate: { __typename?: 'projects_aggregate', aggregate?: { __typename?: 'projects_aggregate_fields', sum?: { __typename?: 'projects_sum_fields', size_bytes?: any | null } | null } | null }, user_storage_quotas: Array<{ __typename?: 'user_storage_quotas', tier_slug?: string | null, purchased_mc?: any | null, tier_until?: any | null, tier_storage_bytes?: any | null, extra_storage_bytes?: any | null, max_storage_bytes?: any | null, max_upload_bytes?: any | null, next_tier_purchased_mc?: any | null, next_tier_storage_bytes?: any | null }> };

export type GetAssetThumbnailQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetAssetThumbnailQuery = { __typename?: 'query_root', assets_by_pk?: { __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, preview_frames?: Array<string> | null } | null };

export type GetAssetThumbnailsByIdsQueryVariables = Exact<{
  ids: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;


export type GetAssetThumbnailsByIdsQuery = { __typename?: 'query_root', assets: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, preview_frames?: Array<string> | null }> };

export type GetUserAssetsQueryVariables = Exact<{
  where?: InputMaybe<Assets_Bool_Exp>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetUserAssetsQuery = { __typename?: 'query_root', assets: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, preview_frames?: Array<string> | null, duration_sec?: any | null, metadata?: any | null, tags: Array<string>, created_at: any, last_used_at: any, pipeline_run_id?: any | null }>, assets_aggregate: { __typename?: 'assets_aggregate', aggregate?: { __typename?: 'assets_aggregate_fields', count: number } | null } };

export type GetAssetTagsQueryVariables = Exact<{
  where?: InputMaybe<Asset_Tags_Bool_Exp>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetAssetTagsQuery = { __typename?: 'query_root', asset_tags: Array<{ __typename?: 'asset_tags', tag?: string | null }>, asset_tags_aggregate: { __typename?: 'asset_tags_aggregate', aggregate?: { __typename?: 'asset_tags_aggregate_fields', count: number } | null } };

export type GetAssetTagCountsQueryVariables = Exact<{
  where?: InputMaybe<Asset_Tag_Counts_Bool_Exp>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetAssetTagCountsQuery = { __typename?: 'query_root', asset_tag_counts: Array<{ __typename?: 'asset_tag_counts', tag?: string | null, type?: string | null, asset_count?: number | null }>, asset_tag_counts_aggregate: { __typename?: 'asset_tag_counts_aggregate', aggregate?: { __typename?: 'asset_tag_counts_aggregate_fields', count: number } | null } };

export type RequestUploadMutationVariables = Exact<{
  filename: Scalars['String']['input'];
  content_type: Scalars['String']['input'];
}>;


export type RequestUploadMutation = { __typename?: 'mutation_root', request_upload: { __typename?: 'request_upload_output', upload_url: string, asset_url: string, key: string } };

export type RequestMultipartUploadMutationVariables = Exact<{
  filename: Scalars['String']['input'];
  content_type: Scalars['String']['input'];
  total_size: Scalars['bigint']['input'];
  part_size?: InputMaybe<Scalars['bigint']['input']>;
}>;


export type RequestMultipartUploadMutation = { __typename?: 'mutation_root', request_multipart_upload: { __typename?: 'request_multipart_upload_output', upload_id: string, key: string, asset_url: string, part_size: any, part_urls: Array<{ __typename?: 'multipart_part_url', part_number: number, url: string }> } };

export type CompleteMultipartUploadMutationVariables = Exact<{
  upload_id: Scalars['String']['input'];
  key: Scalars['String']['input'];
  content_type: Scalars['String']['input'];
  parts: Array<Multipart_Part_Input> | Multipart_Part_Input;
  tags?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
}>;


export type CompleteMultipartUploadMutation = { __typename?: 'mutation_root', complete_multipart_upload: { __typename?: 'create_asset_output', id: string, type: string, url: string, tags: Array<string>, created_at: string } };

export type AbortMultipartUploadMutationVariables = Exact<{
  upload_id: Scalars['String']['input'];
  key: Scalars['String']['input'];
}>;


export type AbortMultipartUploadMutation = { __typename?: 'mutation_root', abort_multipart_upload: { __typename?: 'abort_multipart_upload_output', success: boolean } };

export type CreateAssetMutationVariables = Exact<{
  key: Scalars['String']['input'];
  tags?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
}>;


export type CreateAssetMutation = { __typename?: 'mutation_root', create_asset: { __typename?: 'create_asset_output', id: string, type: string, url: string, tags: Array<string>, created_at: string } };

export type ImportMediaUrlMutationVariables = Exact<{
  url: Scalars['String']['input'];
  tags?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
}>;


export type ImportMediaUrlMutation = { __typename?: 'mutation_root', import_media_url: { __typename?: 'import_media_output', import_id: string, status: string } };

export type CancelMediaImportMutationVariables = Exact<{
  importId: Scalars['String']['input'];
}>;


export type CancelMediaImportMutation = { __typename?: 'mutation_root', cancel_media_import: { __typename?: 'import_media_output', import_id: string, status: string } };

export type DismissAssetImportMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type DismissAssetImportMutation = { __typename?: 'mutation_root', update_asset_imports?: { __typename?: 'asset_imports_mutation_response', affected_rows: number } | null };

export type AssetImportStatusQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type AssetImportStatusQuery = { __typename?: 'query_root', asset_imports_by_pk?: { __typename?: 'asset_imports', id: any, status: string, phase: string, bytes: any, total_bytes: any, code?: string | null, error?: string | null, asset_id?: any | null, finished_at?: any | null, asset?: { __typename?: 'assets', url: string, type: string, thumbnail_url?: string | null, duration_sec?: any | null, size_bytes: any } | null } | null };

export type UserAssetImportsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  failedSince: Scalars['timestamptz']['input'];
}>;


export type UserAssetImportsQuery = { __typename?: 'query_root', asset_imports: Array<{ __typename?: 'asset_imports', id: any, source_url: string, status: string, phase: string, bytes: any, total_bytes: any, code?: string | null, error?: string | null, asset_id?: any | null, started_at: any, finished_at?: any | null }> };

export type DeleteAssetActionMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type DeleteAssetActionMutation = { __typename?: 'mutation_root', delete_asset: { __typename?: 'delete_asset_output', success: boolean } };

export type UpdateAssetTagsMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  tags: Array<Scalars['String']['input']> | Scalars['String']['input'];
}>;


export type UpdateAssetTagsMutation = { __typename?: 'mutation_root', update_assets_by_pk?: { __typename?: 'assets', id: any, tags: Array<string> } | null };

export type ChatMessageFragment = { __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any };

export type GetConversationsQueryVariables = Exact<{
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  where?: InputMaybe<Conversations_Bool_Exp>;
  order_by?: InputMaybe<Array<Conversations_Order_By> | Conversations_Order_By>;
}>;


export type GetConversationsQuery = { __typename?: 'query_root', conversations: Array<{ __typename?: 'conversations', id: any, title: string, last_line: string, last_message_at: any, created_at: any, archived_at?: any | null, last_seen_at?: any | null, status?: string | null, files?: any | null, credits_mc?: any | null }>, conversations_aggregate: { __typename?: 'conversations_aggregate', aggregate?: { __typename?: 'conversations_aggregate_fields', count: number } | null } };

export type WatchConversationListSubscriptionVariables = Exact<{
  limit: Scalars['Int']['input'];
}>;


export type WatchConversationListSubscription = { __typename?: 'subscription_root', conversations: Array<{ __typename?: 'conversations', id: any, title: string, last_line: string, last_message_at: any, last_seen_at?: any | null, status?: string | null }> };

export type GetConversationQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetConversationQuery = { __typename?: 'query_root', conversations_by_pk?: { __typename?: 'conversations', id: any, title: string, archived_at?: any | null, last_seen_at?: any | null, created_at: any } | null };

export type WatchConversationSubscriptionVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type WatchConversationSubscription = { __typename?: 'subscription_root', conversations_by_pk?: { __typename?: 'conversations', id: any, title: string, archived_at?: any | null } | null };

export type GetMessagesQueryVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
  before_seq?: InputMaybe<Scalars['bigint']['input']>;
  limit: Scalars['Int']['input'];
}>;


export type GetMessagesQuery = { __typename?: 'query_root', messages: Array<{ __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any }> };

export type GetChatFileMessagesQueryVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
  matches: Array<Messages_Bool_Exp> | Messages_Bool_Exp;
  limit: Scalars['Int']['input'];
}>;


export type GetChatFileMessagesQuery = { __typename?: 'query_root', messages: Array<{ __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any }> };

export type WatchMessagesSubscriptionVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
  after_seq: Scalars['bigint']['input'];
}>;


export type WatchMessagesSubscription = { __typename?: 'subscription_root', messages_stream: Array<{ __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any }> };

export type WatchChatPlansSubscriptionVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type WatchChatPlansSubscription = { __typename?: 'subscription_root', messages: Array<{ __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any }> };

export type AssistantAnswerScheduleMutationVariables = Exact<{
  message_id: Scalars['uuid']['input'];
  approve: Scalars['Boolean']['input'];
}>;


export type AssistantAnswerScheduleMutation = { __typename?: 'mutation_root', assistant_answer_schedule: { __typename?: 'assistant_answer_schedule_output', message_id: any, status: string, schedule_id: any } };

export type WatchScheduleReviewsSubscriptionVariables = Exact<{
  ids: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;


export type WatchScheduleReviewsSubscription = { __typename?: 'subscription_root', messages: Array<{ __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any }> };

export type WatchMessageUpdatesSubscriptionVariables = Exact<{
  ids: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;


export type WatchMessageUpdatesSubscription = { __typename?: 'subscription_root', messages: Array<{ __typename?: 'messages', id: any, conversation_id: any, turn_id?: any | null, seq: any, role: string, kind: string, status?: string | null, parts: any, text: string, created_at: any }> };

export type WatchTurnChunksSubscriptionVariables = Exact<{
  turn_id: Scalars['uuid']['input'];
  after_seq?: InputMaybe<Scalars['Int']['input']>;
}>;


export type WatchTurnChunksSubscription = { __typename?: 'subscription_root', message_chunks_stream: Array<{ __typename?: 'message_chunks', seq: number, text: string }> };

export type GetTurnChunksQueryVariables = Exact<{
  turn_id: Scalars['uuid']['input'];
  after_seq: Scalars['Int']['input'];
}>;


export type GetTurnChunksQuery = { __typename?: 'query_root', message_chunks: Array<{ __typename?: 'message_chunks', seq: number, text: string }> };

export type ChatTurnStateFragment = { __typename?: 'turns', id: any, status: string, stop_reason?: string | null, error?: string | null, charged_mc: any, created_at: any };

export type GetLatestTurnQueryVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type GetLatestTurnQuery = { __typename?: 'query_root', turns: Array<{ __typename?: 'turns', id: any, status: string, stop_reason?: string | null, error?: string | null, charged_mc: any, created_at: any }> };

export type GetFailedTurnsQueryVariables = Exact<{
  ids: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;


export type GetFailedTurnsQuery = { __typename?: 'query_root', turns: Array<{ __typename?: 'turns', id: any, error?: string | null }> };

export type WatchLatestTurnSubscriptionVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type WatchLatestTurnSubscription = { __typename?: 'subscription_root', turns: Array<{ __typename?: 'turns', finished_at?: any | null, id: any, status: string, stop_reason?: string | null, error?: string | null, charged_mc: any, created_at: any }> };

export type AssistantSendMessageMutationVariables = Exact<{
  conversation_id?: InputMaybe<Scalars['uuid']['input']>;
  text: Scalars['String']['input'];
  asset_ids?: InputMaybe<Array<Scalars['uuid']['input']> | Scalars['uuid']['input']>;
  style_kit_id?: InputMaybe<Scalars['uuid']['input']>;
  references?: InputMaybe<Scalars['jsonb']['input']>;
  idempotency_key: Scalars['String']['input'];
}>;


export type AssistantSendMessageMutation = { __typename?: 'mutation_root', assistant_send_message: { __typename?: 'assistant_send_message_output', conversation_id: any, message_id: any, turn_id: any } };

export type AssistantCancelTurnMutationVariables = Exact<{
  turn_id: Scalars['uuid']['input'];
}>;


export type AssistantCancelTurnMutation = { __typename?: 'mutation_root', assistant_cancel_turn: { __typename?: 'assistant_cancel_turn_output', success: boolean } };

export type AssistantAnswerPlanMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  approve: Scalars['Boolean']['input'];
  idempotency_key: Scalars['String']['input'];
}>;


export type AssistantAnswerPlanMutation = { __typename?: 'mutation_root', assistant_answer_plan: { __typename?: 'assistant_answer_plan_output', plan_message_id: any, status: string, price_changed: boolean } };

export type AssistantAnswerPlanRevisionMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  approve: Scalars['Boolean']['input'];
  idempotency_key: Scalars['String']['input'];
  plan_revision: Scalars['String']['input'];
}>;


export type AssistantAnswerPlanRevisionMutation = { __typename?: 'mutation_root', assistant_answer_plan: { __typename?: 'assistant_answer_plan_output', plan_message_id: any, status: string, price_changed: boolean } };

export type AssistantStopPlanMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
}>;


export type AssistantStopPlanMutation = { __typename?: 'mutation_root', assistant_stop_plan: { __typename?: 'assistant_stop_plan_output', status: string } };

export type AssistantEditCheckpointMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  approve: Scalars['Boolean']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  approved_keyframe_urls?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
}>;


export type AssistantEditCheckpointMutation = { __typename?: 'mutation_root', assistant_edit_checkpoint: { __typename?: 'assistant_edit_checkpoint_output', plan_message_id: any, status: string } };

export type AssistantEditOverageMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  request_id: Scalars['String']['input'];
  approve: Scalars['Boolean']['input'];
  additional_cap_mc?: InputMaybe<Scalars['Int']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
}>;


export type AssistantEditOverageMutation = { __typename?: 'mutation_root', assistant_edit_overage: { __typename?: 'assistant_edit_overage_output', plan_message_id: any, status: string } };

export type AssistantPatchProjectMutationVariables = Exact<{
  project_id: Scalars['uuid']['input'];
  ops: Scalars['jsonb']['input'];
  idempotency_key?: InputMaybe<Scalars['String']['input']>;
}>;


export type AssistantPatchProjectMutation = { __typename?: 'mutation_root', assistant_patch_project: { __typename?: 'assistant_patch_project_output', run_id: any, project_id: any, audio_only: boolean, status: string } };

export type AssistantRollbackProjectMutationVariables = Exact<{
  project_id: Scalars['uuid']['input'];
  version: Scalars['Int']['input'];
  idempotency_key?: InputMaybe<Scalars['String']['input']>;
}>;


export type AssistantRollbackProjectMutation = { __typename?: 'mutation_root', assistant_rollback_project: { __typename?: 'assistant_rollback_project_output', run_id: any, project_id: any, version: number, status: string } };

export type AssistantChangeStepFilesMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  step: Scalars['String']['input'];
  numbers: Array<Scalars['Int']['input']> | Scalars['Int']['input'];
}>;


export type AssistantChangeStepFilesMutation = { __typename?: 'mutation_root', assistant_change_step_files: { __typename?: 'assistant_change_step_files_output', status: string } };

export type AssistantStepModelsQueryVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  step: Scalars['String']['input'];
}>;


export type AssistantStepModelsQuery = { __typename?: 'query_root', assistant_step_models: { __typename?: 'assistant_step_models_output', plan_message_id: any, step: string, pipeline: string, current_model: string, routed_model?: string | null, routed_model_label?: string | null, group_size: number, options: Array<{ __typename?: 'assistant_step_model_option', slug: string, label: string, provider?: string | null, description?: string | null, is_auto: boolean, routed_model?: string | null, routed_model_label?: string | null, estimate_mc: number, ceiling_mc: number, partial: boolean, compatible: boolean, incompatible_reason?: string | null, may_refuse: boolean, over_plan_limit: boolean }> } };

export type AssistantChangeStepModelMutationVariables = Exact<{
  plan_message_id: Scalars['uuid']['input'];
  step: Scalars['String']['input'];
  model: Scalars['String']['input'];
}>;


export type AssistantChangeStepModelMutation = { __typename?: 'mutation_root', assistant_change_step_model: { __typename?: 'assistant_change_step_model_output', plan_message_id: any, status: string } };

export type WatchChatRunsSubscriptionVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type WatchChatRunsSubscription = { __typename?: 'subscription_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, status: string, parent_run_id?: any | null, plan_message_id?: any | null, plan_step?: string | null, error_message?: string | null, credits_charged?: number | null, agent_actual_credits_mc?: number | null, envelope_breakdown?: any | null, created_at: any, started_at?: any | null, completed_at?: any | null, output_video_url?: any | null, output_image_url?: any | null, progress?: any | null, review_pass?: any | null, review_summary?: any | null, review_unmet?: any | null, review_findings?: any | null, review_kept?: any | null, review_why?: any | null, notice?: any | null, pipeline: { __typename?: 'pipelines', slug: string, name: string, cancellable: boolean }, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, duration_sec?: any | null, meta?: any | null }> | null }> };

export type GetChatRunsQueryVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type GetChatRunsQuery = { __typename?: 'query_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, status: string, parent_run_id?: any | null, plan_message_id?: any | null, plan_step?: string | null, error_message?: string | null, credits_charged?: number | null, agent_actual_credits_mc?: number | null, envelope_breakdown?: any | null, created_at: any, started_at?: any | null, completed_at?: any | null, output_video_url?: any | null, output_image_url?: any | null, progress?: any | null, review_pass?: any | null, review_summary?: any | null, review_unmet?: any | null, review_findings?: any | null, review_kept?: any | null, review_why?: any | null, notice?: any | null, pipeline: { __typename?: 'pipelines', slug: string, name: string, cancellable: boolean }, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, duration_sec?: any | null, meta?: any | null }> | null }> };

export type AssistantTranscribeMutationVariables = Exact<{
  audio: Scalars['String']['input'];
  mime_type: Scalars['String']['input'];
}>;


export type AssistantTranscribeMutation = { __typename?: 'mutation_root', assistant_transcribe: { __typename?: 'assistant_transcribe_output', text: string } };

export type RenameConversationMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  title: Scalars['String']['input'];
}>;


export type RenameConversationMutation = { __typename?: 'mutation_root', update_conversations_by_pk?: { __typename?: 'conversations', id: any, title: string } | null };

export type ArchiveConversationMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  archived_at?: InputMaybe<Scalars['timestamptz']['input']>;
}>;


export type ArchiveConversationMutation = { __typename?: 'mutation_root', update_conversations_by_pk?: { __typename?: 'conversations', id: any, archived_at?: any | null } | null };

export type DeleteConversationMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type DeleteConversationMutation = { __typename?: 'mutation_root', delete_conversations_by_pk?: { __typename?: 'conversations', id: any } | null };

export type MarkConversationSeenMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type MarkConversationSeenMutation = { __typename?: 'mutation_root', update_conversations_by_pk?: { __typename?: 'conversations', id: any } | null };

export type GetAssistantSettingsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAssistantSettingsQuery = { __typename?: 'query_root', assistant_settings: Array<{ __typename?: 'assistant_settings', memory_enabled: boolean, no_ask_mc: any, plan_cap_mc: any }>, assistant_memory: Array<{ __typename?: 'assistant_memory', id: any, text: string, created_at: any }>, schedules: { __typename?: 'assistant_schedules_aggregate', aggregate?: { __typename?: 'assistant_schedules_aggregate_fields', count: number } | null }, paused_schedules: { __typename?: 'assistant_schedules_aggregate', aggregate?: { __typename?: 'assistant_schedules_aggregate_fields', count: number } | null }, next_schedule: Array<{ __typename?: 'assistant_schedules', next_run_at?: any | null, timezone: string }> };

export type GetHouseStyleQueryVariables = Exact<{ [key: string]: never; }>;


export type GetHouseStyleQuery = { __typename?: 'query_root', assistant_settings: Array<{ __typename?: 'assistant_settings', memory_enabled: boolean }>, assistant_memory: Array<{ __typename?: 'assistant_memory', id: any, text: string, created_at: any }> };

export type SaveAssistantLimitsMutationVariables = Exact<{
  no_ask_mc: Scalars['bigint']['input'];
  plan_cap_mc: Scalars['bigint']['input'];
}>;


export type SaveAssistantLimitsMutation = { __typename?: 'mutation_root', insert_assistant_settings_one?: { __typename?: 'assistant_settings', memory_enabled: boolean, no_ask_mc: any, plan_cap_mc: any } | null };

export type SetAssistantMemoryMutationVariables = Exact<{
  memory_enabled: Scalars['Boolean']['input'];
}>;


export type SetAssistantMemoryMutation = { __typename?: 'mutation_root', insert_assistant_settings_one?: { __typename?: 'assistant_settings', memory_enabled: boolean, no_ask_mc: any, plan_cap_mc: any } | null };

export type ForgetFactMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type ForgetFactMutation = { __typename?: 'mutation_root', delete_assistant_memory?: { __typename?: 'assistant_memory_mutation_response', affected_rows: number } | null };

export type UndoSavedFactMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  expected_text: Scalars['String']['input'];
}>;


export type UndoSavedFactMutation = { __typename?: 'mutation_root', delete_assistant_memory?: { __typename?: 'assistant_memory_mutation_response', affected_rows: number } | null };

export type AssistantScheduleRowFragment = { __typename?: 'assistant_schedules', id: any, conversation_id?: any | null, title: string, task: string, asset_ids: Array<any>, cadence: string, weekday?: any | null, month_day?: any | null, at_time: string, timezone: string, max_run_mc: any, max_month_mc: any, status: string, paused_reason?: string | null, next_run_at?: any | null, last_run_at?: any | null, month_spent_mc?: any | null, last_status?: string | null };

export type GetAssistantSchedulesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAssistantSchedulesQuery = { __typename?: 'query_root', assistant_schedules: Array<{ __typename?: 'assistant_schedules', id: any, conversation_id?: any | null, title: string, task: string, asset_ids: Array<any>, cadence: string, weekday?: any | null, month_day?: any | null, at_time: string, timezone: string, max_run_mc: any, max_month_mc: any, status: string, paused_reason?: string | null, next_run_at?: any | null, last_run_at?: any | null, month_spent_mc?: any | null, last_status?: string | null }> };

export type GetAssistantScheduleOfChatQueryVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type GetAssistantScheduleOfChatQuery = { __typename?: 'query_root', assistant_schedules: Array<{ __typename?: 'assistant_schedules', id: any, conversation_id?: any | null, title: string, task: string, asset_ids: Array<any>, cadence: string, weekday?: any | null, month_day?: any | null, at_time: string, timezone: string, max_run_mc: any, max_month_mc: any, status: string, paused_reason?: string | null, next_run_at?: any | null, last_run_at?: any | null, month_spent_mc?: any | null, last_status?: string | null }> };

export type AssistantSaveScheduleMutationVariables = Exact<{
  id?: InputMaybe<Scalars['uuid']['input']>;
  title: Scalars['String']['input'];
  task: Scalars['String']['input'];
  asset_ids?: InputMaybe<Array<Scalars['uuid']['input']> | Scalars['uuid']['input']>;
  cadence: Scalars['String']['input'];
  weekday?: InputMaybe<Scalars['Int']['input']>;
  month_day?: InputMaybe<Scalars['Int']['input']>;
  at_time: Scalars['String']['input'];
  timezone: Scalars['String']['input'];
  max_run_mc: Scalars['Int']['input'];
  max_month_mc: Scalars['Int']['input'];
}>;


export type AssistantSaveScheduleMutation = { __typename?: 'mutation_root', assistant_save_schedule: { __typename?: 'assistant_save_schedule_output', id: any, status: string, next_run_at?: string | null } };

export type AssistantPauseScheduleMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type AssistantPauseScheduleMutation = { __typename?: 'mutation_root', update_assistant_schedules_by_pk?: { __typename?: 'assistant_schedules', id: any, status: string } | null };

export type AssistantSetScheduleStatusMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  status: Scalars['String']['input'];
}>;


export type AssistantSetScheduleStatusMutation = { __typename?: 'mutation_root', assistant_set_schedule_status: { __typename?: 'assistant_save_schedule_output', id: any, status: string, next_run_at?: string | null } };

export type AssistantDeleteScheduleMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type AssistantDeleteScheduleMutation = { __typename?: 'mutation_root', delete_assistant_schedules_by_pk?: { __typename?: 'assistant_schedules', id: any } | null };

export type AssistantRunScheduleMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type AssistantRunScheduleMutation = { __typename?: 'mutation_root', assistant_run_schedule: { __typename?: 'assistant_send_message_output', conversation_id: any, turn_id: any } };

export type ForgetAllFactsMutationVariables = Exact<{ [key: string]: never; }>;


export type ForgetAllFactsMutation = { __typename?: 'mutation_root', delete_assistant_memory?: { __typename?: 'assistant_memory_mutation_response', affected_rows: number } | null };

export type GetSavedFactsQueryVariables = Exact<{
  ids: Array<Scalars['uuid']['input']> | Scalars['uuid']['input'];
}>;


export type GetSavedFactsQuery = { __typename?: 'query_root', assistant_memory: Array<{ __typename?: 'assistant_memory', id: any, text: string }> };

export type GetMessageRatingsQueryVariables = Exact<{
  conversation_id: Scalars['uuid']['input'];
}>;


export type GetMessageRatingsQuery = { __typename?: 'query_root', message_ratings: Array<{ __typename?: 'message_ratings', message_id: any, rating: string }> };

export type RateMessageMutationVariables = Exact<{
  message_id: Scalars['uuid']['input'];
  rating: Scalars['String']['input'];
}>;


export type RateMessageMutation = { __typename?: 'mutation_root', insert_message_ratings_one?: { __typename?: 'message_ratings', message_id: any, rating: string } | null };

export type ClearMessageRatingMutationVariables = Exact<{
  message_id: Scalars['uuid']['input'];
}>;


export type ClearMessageRatingMutation = { __typename?: 'mutation_root', delete_message_ratings?: { __typename?: 'message_ratings_mutation_response', affected_rows: number } | null };

export type GetChatProjectsQueryVariables = Exact<{
  chat_id: Scalars['uuid']['input'];
}>;


export type GetChatProjectsQuery = { __typename?: 'query_root', projects: Array<{ __typename?: 'projects', id: any, chat_id?: any | null, size_bytes: any, created_at: any, updated_at: any, view?: any | null }> };

export type GetProjectQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetProjectQuery = { __typename?: 'query_root', projects_by_pk?: { __typename?: 'projects', id: any, chat_id?: any | null, size_bytes: any, created_at: any, updated_at: any, view?: any | null } | null };

export type DeleteProjectMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type DeleteProjectMutation = { __typename?: 'mutation_root', delete_projects_by_pk?: { __typename?: 'projects', id: any } | null };

export type LoginMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  referral_code?: InputMaybe<Scalars['String']['input']>;
}>;


export type LoginMutation = { __typename?: 'mutation_root', login: { __typename?: 'auth_result', success: boolean, message: string, token?: string | null } };

export type CreateAuthHandoffCodeMutationVariables = Exact<{
  redirect_uri: Scalars['String']['input'];
  code_challenge: Scalars['String']['input'];
}>;


export type CreateAuthHandoffCodeMutation = { __typename?: 'mutation_root', create_auth_handoff_code: { __typename?: 'create_auth_handoff_code_output', code: string, expires_at: string } };

export type ExchangeAuthHandoffCodeMutationVariables = Exact<{
  code: Scalars['String']['input'];
  redirect_uri: Scalars['String']['input'];
  code_verifier: Scalars['String']['input'];
}>;


export type ExchangeAuthHandoffCodeMutation = { __typename?: 'mutation_root', exchange_auth_handoff_code: { __typename?: 'exchange_auth_handoff_code_output', token: string, expires_at: string } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { __typename?: 'mutation_root', logout: { __typename?: 'logout_output', success: boolean } };

export type InitVerificationFlowMutationVariables = Exact<{
  email?: InputMaybe<Scalars['String']['input']>;
  force?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type InitVerificationFlowMutation = { __typename?: 'mutation_root', init_verification_flow: { __typename?: 'auth_flow', id: string, csrf_token: string } };

export type SubmitVerificationCodeMutationVariables = Exact<{
  flowId: Scalars['String']['input'];
  code: Scalars['String']['input'];
  csrf_token: Scalars['String']['input'];
}>;


export type SubmitVerificationCodeMutation = { __typename?: 'mutation_root', submit_verification_code: { __typename?: 'auth_result', success: boolean, message: string } };

export type RequestPasswordResetMutationVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type RequestPasswordResetMutation = { __typename?: 'mutation_root', request_password_reset: { __typename?: 'auth_result', success: boolean, message: string } };

export type ResetPasswordMutationVariables = Exact<{
  email: Scalars['String']['input'];
  code: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
}>;


export type ResetPasswordMutation = { __typename?: 'mutation_root', reset_password: { __typename?: 'auth_result', success: boolean, message: string } };

export type GetCreditPacksQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCreditPacksQuery = { __typename?: 'query_root', credit_packs: Array<{ __typename?: 'credit_packs', id: any, slug: string, name: string, sort_order: number, translations: Array<{ __typename?: 'credit_pack_translations', locale: string, name?: string | null }>, versions: Array<{ __typename?: 'credit_pack_versions', id: any, price_cents: number, credits: number }> }> };

export type GetStorageTiersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetStorageTiersQuery = { __typename?: 'query_root', storage_tiers: Array<{ __typename?: 'storage_tiers', slug: string, min_purchased_mc: any, max_storage_bytes: any, max_upload_bytes: any }> };

export type GetWelcomeGrantQueryVariables = Exact<{ [key: string]: never; }>;


export type GetWelcomeGrantQuery = { __typename?: 'query_root', welcome_grants_by_pk?: { __typename?: 'welcome_grants', credits_mc: any } | null };

export type GetLocalizedPricesQueryVariables = Exact<{
  country: Scalars['String']['input'];
}>;


export type GetLocalizedPricesQuery = { __typename?: 'query_root', localized_product_prices: Array<{ __typename?: 'localized_product_prices', product_kind?: string | null, product_slug?: string | null, country?: string | null, currency?: string | null, usd_price_cents?: number | null, converted_price?: any | null }>, countries: Array<{ __typename?: 'countries', code: string, name: string, currency?: string | null }> };

export type GetCreditBalanceQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCreditBalanceQuery = { __typename?: 'query_root', get_credit_balance?: { __typename?: 'credit_balance_output', balance: number, reserved: number, available: number } | null };

export type GetCreditHistoryQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCreditHistoryQuery = { __typename?: 'query_root', get_credit_history: Array<{ __typename?: 'credit_history_entry', type: string, amount: number, description: string, created_at: string, pipeline_run_id?: string | null, pipeline_slug?: string | null, pipeline_name?: string | null, status?: string | null, reservation_mc?: number | null, conversation_id?: string | null }> };

export type CreatePaymentMutationVariables = Exact<{
  provider: Scalars['String']['input'];
  attempt_id: Scalars['uuid']['input'];
  credit_pack_slug: Scalars['String']['input'];
  currency_id?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
}>;


export type CreatePaymentMutation = { __typename?: 'mutation_root', create_payment: { __typename?: 'payment_output', success: boolean, payment_id: string, deposit_address?: string | null, expected_usdt?: number | null, credits: number, bonus_credits?: number | null, network?: string | null, currency_id?: string | null, expires_at: string, provider: string, status: string, asset?: string | null, amount: string, remaining_amount?: string | null, payment_uri?: string | null, qr_code_data_url?: string | null, top_up_payment_uri?: string | null, top_up_qr_code_data_url?: string | null, required_confirmations?: number | null, confirmations?: number | null, amount_paid_usdt?: number | null, granted_at?: string | null, tx_hash?: string | null, currency?: string | null, detail?: string | null } };

export type GetExpiringCreditsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetExpiringCreditsQuery = { __typename?: 'query_root', user_credit_balance_breakdown: Array<{ __typename?: 'user_credit_balance_breakdown', retry_mc?: any | null, expiring_mc?: any | null, next_expiry_at?: any | null }> };

export type GetCryptoPaymentCurrenciesQueryVariables = Exact<{
  provider: Scalars['String']['input'];
}>;


export type GetCryptoPaymentCurrenciesQuery = { __typename?: 'query_root', crypto_payment_currencies: Array<{ __typename?: 'crypto_payment_currencies', currency_id: string, network: string, asset: string, label: string, decimals: number, min_usdt: any }> };

export type GetPaymentQueryVariables = Exact<{
  provider: Scalars['String']['input'];
  id: Scalars['uuid']['input'];
}>;


export type GetPaymentQuery = { __typename?: 'query_root', get_payment_status: { __typename?: 'payment_output', success: boolean, payment_id: string, provider: string, status: string, credits: number, bonus_credits?: number | null, expected_usdt?: number | null, amount_paid_usdt?: number | null, deposit_address?: string | null, currency_id?: string | null, network?: string | null, expires_at: string, granted_at?: string | null, tx_hash?: string | null, asset?: string | null, amount: string, remaining_amount?: string | null, payment_uri?: string | null, qr_code_data_url?: string | null, top_up_payment_uri?: string | null, top_up_qr_code_data_url?: string | null, required_confirmations?: number | null, confirmations?: number | null, currency?: string | null, detail?: string | null } };

export type GetPaymentsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetPaymentsQuery = { __typename?: 'query_root', payments: Array<{ __typename?: 'payment_output', payment_id: string, provider: string, kind?: string | null, status: string, credits: number, amount: string, currency?: string | null, expires_at: string, granted_at?: string | null, created_at?: string | null }> };

export type ProviderTermsQueryVariables = Exact<{ [key: string]: never; }>;


export type ProviderTermsQuery = { __typename?: 'query_root', providers: Array<{ __typename?: 'providers', slug: string, label?: string | null, terms_url?: string | null, acceptable_use_url?: string | null, privacy_url?: string | null, terms_verified_at?: any | null }> };

export type ModelsQueryVariables = Exact<{ [key: string]: never; }>;


export type ModelsQuery = { __typename?: 'query_root', models: Array<{ __typename?: 'models', slug: string, provider: string, label: string, public_name?: string | null, aliases: Array<string>, description: string, long_description?: string | null, icon_url?: string | null, poster_url?: string | null, max_input_images?: number | null, featured: boolean, quality_score?: any | null, sort_order: number, provider_info: { __typename?: 'providers', label?: string | null }, capabilities: Array<{ __typename?: 'model_capabilities', capability_slug: string }>, content_restrictions: Array<{ __typename?: 'model_content_restrictions', restriction_slug: string, source_url: string, restriction: { __typename?: 'content_restrictions', description: string } }>, pipeline_models: Array<{ __typename?: 'pipeline_models', pipeline_slug: string, sort_order: number, input_schema: any, auto_route_order?: number | null }>, translations: Array<{ __typename?: 'model_translations', locale: string, description?: string | null, long_description?: string | null }> }> };

export type GetNotificationsQueryVariables = Exact<{
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetNotificationsQuery = { __typename?: 'query_root', notifications: Array<{ __typename?: 'notifications', id: any, type: string, title: string, body?: string | null, metadata?: any | null, read: boolean, created_at: any }>, unread: { __typename?: 'notifications_aggregate', aggregate?: { __typename?: 'notifications_aggregate_fields', count: number } | null } };

export type MarkNotificationReadMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type MarkNotificationReadMutation = { __typename?: 'mutation_root', update_notifications_by_pk?: { __typename?: 'notifications', id: any, read: boolean } | null };

export type MarkAllNotificationsReadMutationVariables = Exact<{ [key: string]: never; }>;


export type MarkAllNotificationsReadMutation = { __typename?: 'mutation_root', update_notifications?: { __typename?: 'notifications_mutation_response', affected_rows: number } | null };

export type GetCheckoutProvidersQueryVariables = Exact<{
  country: Scalars['String']['input'];
  platform: Scalars['String']['input'];
  locale: Scalars['String']['input'];
}>;


export type GetCheckoutProvidersQuery = { __typename?: 'query_root', resolve_payment_providers: Array<{ __typename?: 'payment_provider_resolved_row', slug?: string | null, kind?: string | null, label?: string | null, description?: string | null, fee_bps?: number | null, price_source?: string | null, sort_order?: number | null }> };

export type GetPipelinesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetPipelinesQuery = { __typename?: 'query_root', pipelines: Array<{ __typename?: 'pipelines', id: any, slug: string, name: string, description?: string | null, category: string, icon_url?: string | null, preview_url?: string | null, providers: Array<string>, models: Array<string>, input_schema: any, ui_schema: any, output_schema: any, seo_content?: string | null, seo_faq?: any | null, tags: Array<string>, hints: any, cancellable: boolean, api_only: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }>, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null, description?: string | null, seo_content?: string | null, seo_faq?: any | null, hints?: any | null, form_i18n?: any | null }>, shares: Array<{ __typename?: 'shares', id: any, slug: string, title: string, caption?: string | null, content?: string | null, content_kind?: string | null, inputs?: any | null, model_slug?: string | null, model?: { __typename?: 'models', slug: string, label: string, public_name?: string | null } | null, media: Array<{ __typename?: 'share_media', role: string, kind: string, url: string, poster_url?: string | null }>, translations: Array<{ __typename?: 'share_translations', locale: string, title?: string | null, caption?: string | null }> }> }> };

export type GetPipelineSlugAliasesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetPipelineSlugAliasesQuery = { __typename?: 'query_root', pipeline_slug_aliases: Array<{ __typename?: 'pipeline_slug_aliases', slug: string, pipeline_slug: string }> };

export type GetPipelinesListQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetPipelinesListQuery = { __typename?: 'query_root', pipelines: Array<{ __typename?: 'pipelines', id: any, slug: string, name: string, description?: string | null, category: string, icon_url?: string | null, preview_url?: string | null, providers: Array<string>, models: Array<string>, tags: Array<string>, hints: any, cancellable: boolean, api_only: boolean }> };

export type SearchPipelinesQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
}>;


export type SearchPipelinesQuery = { __typename?: 'query_root', pipelines: Array<{ __typename?: 'pipelines', id: any, slug: string, name: string, description?: string | null, category: string, icon_url?: string | null, preview_url?: string | null, providers: Array<string>, models: Array<string>, tags: Array<string>, hints: any, cancellable: boolean, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null, description?: string | null }> }>, pipelines_aggregate: { __typename?: 'pipelines_aggregate', aggregate?: { __typename?: 'pipelines_aggregate_fields', count: number } | null } };

export type GetPipelineBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetPipelineBySlugQuery = { __typename?: 'query_root', pipelines: Array<{ __typename?: 'pipelines', id: any, slug: string, name: string, description?: string | null, category: string, icon_url?: string | null, preview_url?: string | null, providers: Array<string>, models: Array<string>, input_schema: any, ui_schema: any, output_schema: any, tags: Array<string>, hints: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }>, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null, description?: string | null, form_i18n?: any | null }> }> };

export type EstimatePipelineCostQueryVariables = Exact<{
  pipeline_slug: Scalars['String']['input'];
  input: Scalars['jsonb']['input'];
}>;


export type EstimatePipelineCostQuery = { __typename?: 'query_root', estimate_pipeline_cost?: { __typename?: 'estimate_pipeline_cost_output', pipeline_slug: string, reservation_mc: number, estimated_mc: number, is_metered: boolean, estimate_is_partial: boolean, ceiling_mc?: number | null, length_unknown: boolean, routed_model?: string | null, routed_reason_code?: string | null, routed_reason_params?: any | null, incompatible_models?: any | null, model_input_schema?: any | null } | null };

export type PipelineModelsQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type PipelineModelsQuery = { __typename?: 'query_root', pipeline_models: Array<{ __typename?: 'pipeline_models', model_slug: string, sort_order: number, input_schema: any, auto_route_order?: number | null, model: { __typename?: 'models', slug: string, label: string, public_name?: string | null, description: string, long_description?: string | null, provider: string, quality_score?: any | null, icon_url?: string | null, capabilities: Array<{ __typename?: 'model_capabilities', capability_slug: string }>, provider_info: { __typename?: 'providers', label?: string | null }, translations: Array<{ __typename?: 'model_translations', locale: string, description?: string | null }> } }> };

export type PipelinePricingQueryVariables = Exact<{ [key: string]: never; }>;


export type PipelinePricingQuery = { __typename?: 'query_root', pipeline_pricing: Array<{ __typename?: 'pipeline_pricing_row', slug: string, from_mc: number, to_mc?: number | null, metered: boolean, estimate_is_partial: boolean }> };

export type RunPipelineMutationVariables = Exact<{
  pipeline_slug: Scalars['String']['input'];
  input: Scalars['jsonb']['input'];
}>;


export type RunPipelineMutation = { __typename?: 'mutation_root', run_pipeline?: { __typename?: 'run_pipeline_output', run_id: string, workflow_id: string } | null };

export type ImprovePromptMutationVariables = Exact<{
  pipeline: Scalars['String']['input'];
  text: Scalars['String']['input'];
  model?: InputMaybe<Scalars['String']['input']>;
  mode?: InputMaybe<Scalars['String']['input']>;
  references?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
}>;


export type ImprovePromptMutation = { __typename?: 'mutation_root', improve_prompt: { __typename?: 'improve_prompt_output', text: string } };

export type CancelPipelineRunMutationVariables = Exact<{
  run_id: Scalars['String']['input'];
}>;


export type CancelPipelineRunMutation = { __typename?: 'mutation_root', cancel_pipeline_run?: { __typename?: 'cancel_pipeline_run_output', success: boolean } | null };

export type GetPipelineRunQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetPipelineRunQuery = { __typename?: 'query_root', pipeline_runs_by_pk?: { __typename?: 'pipeline_runs', id: any, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, started_at?: any | null, created_at: any, completed_at?: any | null, share_token?: any | null, share_watermark: boolean, conversation_id?: any | null, pipeline_name?: string | null, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }>, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null }> }, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, created_at: any }> | null, workflow_execution?: { __typename?: 'executions_visibility', status: number, start_time: any, close_time?: any | null } | null } | null };

export type GetDashboardRunQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetDashboardRunQuery = { __typename?: 'query_root', pipeline_runs_by_pk?: { __typename?: 'pipeline_runs', id: any, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, started_at?: any | null, created_at: any, completed_at?: any | null, share_token?: any | null, share_watermark: boolean, conversation_id?: any | null, pipeline_name?: string | null, conversation?: { __typename?: 'conversations', id: any, title: string } | null, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }>, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null }> }, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null, created_at: any }> | null, workflow_execution?: { __typename?: 'executions_visibility', status: number, start_time: any, close_time?: any | null } | null } | null };

export type GetPipelineRunsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
}>;


export type GetPipelineRunsQuery = { __typename?: 'query_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, pipeline_name?: string | null, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, started_at?: any | null, created_at: any, completed_at?: any | null, share_token?: any | null, share_watermark: boolean, conversation_id?: any | null, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }>, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null }> }, workflow_execution?: { __typename?: 'executions_visibility', status: number, start_time: any, close_time?: any | null } | null }>, pipeline_runs_aggregate: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number } | null }, completed: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number, sum?: { __typename?: 'pipeline_runs_sum_fields', credits_charged?: number | null } | null } | null }, charged: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', sum?: { __typename?: 'pipeline_runs_sum_fields', credits_charged?: number | null, agent_actual_credits_mc?: number | null } | null } | null } };

export type GetDashboardRunsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<Pipeline_Runs_Bool_Exp>;
}>;


export type GetDashboardRunsQuery = { __typename?: 'query_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, pipeline_name?: string | null, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, started_at?: any | null, created_at: any, completed_at?: any | null, share_token?: any | null, share_watermark: boolean, conversation_id?: any | null, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }>, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null }> }, conversation?: { __typename?: 'conversations', id: any, title: string } | null, workflow_execution?: { __typename?: 'executions_visibility', status: number, start_time: any, close_time?: any | null } | null }>, pipeline_runs_aggregate: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number } | null }, completed: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number, sum?: { __typename?: 'pipeline_runs_sum_fields', credits_charged?: number | null } | null } | null }, charged: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', sum?: { __typename?: 'pipeline_runs_sum_fields', credits_charged?: number | null, agent_actual_credits_mc?: number | null } | null } | null } };

export type GetPipelineRunsBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetPipelineRunsBySlugQuery = { __typename?: 'query_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, started_at?: any | null, created_at: any, completed_at?: any | null, share_token?: any | null, share_watermark: boolean, conversation_id?: any | null, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }> }, conversation?: { __typename?: 'conversations', id: any, title: string } | null, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null }> | null, workflow_execution?: { __typename?: 'executions_visibility', status: number, start_time: any, close_time?: any | null } | null }>, pipeline_runs_aggregate: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number } | null } };

export type GetActivePipelineRunsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetActivePipelineRunsQuery = { __typename?: 'query_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, status: string, created_at: any, pipeline: { __typename?: 'pipelines', name: string, slug: string, cancellable: boolean } }>, active_count: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number } | null } };

export type SetRunShareMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  token?: InputMaybe<Scalars['uuid']['input']>;
  watermark: Scalars['Boolean']['input'];
}>;


export type SetRunShareMutation = { __typename?: 'mutation_root', update_pipeline_runs_by_pk?: { __typename?: 'pipeline_runs', id: any, share_token?: any | null, share_watermark: boolean } | null };

export type GetDispatchBlocksQueryVariables = Exact<{ [key: string]: never; }>;


export type GetDispatchBlocksQuery = { __typename?: 'query_root', dispatch_blocks: Array<{ __typename?: 'dispatch_blocks', id: any, pipeline_slug?: string | null, user_id?: any | null, reason: string, created_at: any }> };

export type GetShareQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetShareQuery = { __typename?: 'query_root', shares: Array<{ __typename?: 'shares', id: any, slug: string, title: string, caption?: string | null, content?: string | null, content_kind?: string | null, inputs?: any | null, model_slug?: string | null, credits_mc?: number | null, ceiling_mc?: number | null, is_official?: boolean | null, visibility: string, watermark: boolean, published_at: any, model?: { __typename?: 'models', slug: string, label: string, public_name?: string | null } | null, media: Array<{ __typename?: 'share_media', role: string, kind: string, url: string, poster_url?: string | null, width?: number | null, height?: number | null, duration_sec?: any | null }>, translations: Array<{ __typename?: 'share_translations', locale: string, title?: string | null, caption?: string | null }>, pipeline: { __typename?: 'pipelines', slug: string, name: string, translations: Array<{ __typename?: 'pipeline_translations', locale: string, name?: string | null }> } }> };

export type OfficialSharesQueryVariables = Exact<{ [key: string]: never; }>;


export type OfficialSharesQuery = { __typename?: 'query_root', shares: Array<{ __typename?: 'shares', slug: string, updated_at: any, translations: Array<{ __typename?: 'share_translations', locale: string }> }> };

export type GetMyStyleKitsQueryVariables = Exact<{
  where?: InputMaybe<Style_Kits_Bool_Exp>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetMyStyleKitsQuery = { __typename?: 'query_root', style_kits: Array<{ __typename?: 'style_kits', id: any, slug?: string | null, name: string, summary: string, category: string, input_mode: string, style_markdown: string, reference_asset_ids: any, source_project_id?: any | null, is_builtin: boolean, preview_poster_url?: string | null, preview_video_url?: string | null, before_poster_url?: string | null, before_video_url?: string | null, prompt_hint: string, featured: boolean, tags: any, i18n: any, example_slug?: string | null, sort_order: number, created_at: any, updated_at: any }>, style_kits_aggregate: { __typename?: 'style_kits_aggregate', aggregate?: { __typename?: 'style_kits_aggregate_fields', count: number } | null } };

export type GetAvailableStyleKitsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetAvailableStyleKitsQuery = { __typename?: 'query_root', style_kits: Array<{ __typename?: 'style_kits', id: any, slug?: string | null, name: string, summary: string, category: string, input_mode: string, style_markdown: string, reference_asset_ids: any, source_project_id?: any | null, is_builtin: boolean, preview_poster_url?: string | null, preview_video_url?: string | null, before_poster_url?: string | null, before_video_url?: string | null, prompt_hint: string, featured: boolean, tags: any, i18n: any, example_slug?: string | null, sort_order: number, created_at: any, updated_at: any }> };

export type GetBuiltinStylePresetsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetBuiltinStylePresetsQuery = { __typename?: 'query_root', style_kits: Array<{ __typename?: 'style_kits', id: any, slug?: string | null, name: string, summary: string, category: string, input_mode: string, preview_poster_url?: string | null, preview_video_url?: string | null, before_poster_url?: string | null, before_video_url?: string | null, prompt_hint: string, featured: boolean, tags: any, i18n: any, example_slug?: string | null, is_builtin: boolean, sort_order: number }> };

export type GetStyleKitByIdQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetStyleKitByIdQuery = { __typename?: 'query_root', style_kits_by_pk?: { __typename?: 'style_kits', id: any, slug?: string | null, name: string, summary: string, category: string, input_mode: string, style_markdown: string, reference_asset_ids: any, source_project_id?: any | null, is_builtin: boolean, preview_poster_url?: string | null, preview_video_url?: string | null, before_poster_url?: string | null, before_video_url?: string | null, prompt_hint: string, featured: boolean, tags: any, i18n: any, example_slug?: string | null, sort_order: number, created_at: any, updated_at: any } | null };

export type CreateStyleKitMutationVariables = Exact<{
  object: Style_Kits_Insert_Input;
}>;


export type CreateStyleKitMutation = { __typename?: 'mutation_root', insert_style_kits_one?: { __typename?: 'style_kits', id: any, slug?: string | null, name: string, summary: string, category: string, input_mode: string, style_markdown: string, reference_asset_ids: any, source_project_id?: any | null, is_builtin: boolean, preview_poster_url?: string | null, preview_video_url?: string | null, before_poster_url?: string | null, before_video_url?: string | null, prompt_hint: string, featured: boolean, tags: any, i18n: any, example_slug?: string | null, sort_order: number, created_at: any, updated_at: any } | null };

export type UpdateStyleKitMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
  set: Style_Kits_Set_Input;
}>;


export type UpdateStyleKitMutation = { __typename?: 'mutation_root', update_style_kits_by_pk?: { __typename?: 'style_kits', id: any, slug?: string | null, name: string, summary: string, category: string, input_mode: string, style_markdown: string, reference_asset_ids: any, source_project_id?: any | null, is_builtin: boolean, preview_poster_url?: string | null, preview_video_url?: string | null, before_poster_url?: string | null, before_video_url?: string | null, prompt_hint: string, featured: boolean, tags: any, i18n: any, example_slug?: string | null, sort_order: number, created_at: any, updated_at: any } | null };

export type DeleteStyleKitMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type DeleteStyleKitMutation = { __typename?: 'mutation_root', delete_style_kits_by_pk?: { __typename?: 'style_kits', id: any } | null };

export type WatchPipelineRunSubscriptionVariables = Exact<{
  run_id: Scalars['uuid']['input'];
}>;


export type WatchPipelineRunSubscription = { __typename?: 'subscription_root', pipeline_runs_by_pk?: { __typename?: 'pipeline_runs', id: any, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, created_at: any, completed_at?: any | null, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }> }, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null }> | null } | null };

export type WatchActivePipelineRunsSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type WatchActivePipelineRunsSubscription = { __typename?: 'subscription_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, status: string, created_at: any, pipeline: { __typename?: 'pipelines', name: string, slug: string } }> };

export type WatchPipelineRunsBySlugSubscriptionVariables = Exact<{
  slug: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
}>;


export type WatchPipelineRunsBySlugSubscription = { __typename?: 'subscription_root', pipeline_runs: Array<{ __typename?: 'pipeline_runs', id: any, status: string, input: any, output?: any | null, error_message?: string | null, credits_charged?: number | null, parent_run_id?: any | null, agent_actual_credits_mc?: number | null, created_at: any, completed_at?: any | null, share_token?: any | null, share_watermark: boolean, pipeline: { __typename?: 'pipelines', name: string, slug: string, output_schema: any, input_schema: any, ui_schema: any, cancellable: boolean, parameter_aliases: Array<{ __typename?: 'pipeline_parameter_aliases', alias: string, name: string, value_map?: any | null, number_scale?: any | null, numeric_string: boolean }> }, assets?: Array<{ __typename?: 'assets', id: any, type: string, url: string, thumbnail_url?: string | null }> | null }> };

export type WatchPipelineRunCountBySlugSubscriptionVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type WatchPipelineRunCountBySlugSubscription = { __typename?: 'subscription_root', pipeline_runs_aggregate: { __typename?: 'pipeline_runs_aggregate', aggregate?: { __typename?: 'pipeline_runs_aggregate_fields', count: number } | null } };

export type WatchNotificationsSubscriptionVariables = Exact<{
  limit: Scalars['Int']['input'];
}>;


export type WatchNotificationsSubscription = { __typename?: 'subscription_root', notifications: Array<{ __typename?: 'notifications', id: any, type: string, title: string, body?: string | null, metadata?: any | null, read: boolean, created_at: any }> };

export type WatchBillingUpdatesSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type WatchBillingUpdatesSubscription = { __typename?: 'subscription_root', users: Array<{ __typename?: 'users', updated_at: any }> };

export type GetMyApiKeysQueryVariables = Exact<{
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetMyApiKeysQuery = { __typename?: 'query_root', personal_access_tokens: Array<{ __typename?: 'personal_access_tokens', id: any, name: string, scopes: Array<string>, last_used_at?: any | null, created_at: any, expires_at: any, revoked_at?: any | null, credit_limit_mc?: any | null, reset_period: string, window_start?: any | null, window_used_mc: any, window_reserved_mc: any, lifetime_used_mc: any }>, personal_access_tokens_aggregate: { __typename?: 'personal_access_tokens_aggregate', aggregate?: { __typename?: 'personal_access_tokens_aggregate_fields', count: number } | null } };

export type CreatePersonalAccessTokenMutationVariables = Exact<{
  name: Scalars['String']['input'];
  scopes?: InputMaybe<Array<Scalars['String']['input']> | Scalars['String']['input']>;
  creditLimit?: InputMaybe<Scalars['Int']['input']>;
  resetPeriod?: InputMaybe<Scalars['String']['input']>;
  expiresInDays?: InputMaybe<Scalars['Int']['input']>;
}>;


export type CreatePersonalAccessTokenMutation = { __typename?: 'mutation_root', create_personal_access_token: { __typename?: 'create_personal_access_token_output', success: boolean, id: string, token: string, jti: string, expires_at: string } };

export type RevokePersonalAccessTokenMutationVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type RevokePersonalAccessTokenMutation = { __typename?: 'mutation_root', revoke_personal_access_token: { __typename?: 'revoke_personal_access_token_output', success: boolean, revoked_at: string } };

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCurrentUserQuery = { __typename?: 'query_root', current_user: { __typename?: 'current_user_output', id: string, email: string, name: string, email_verified: boolean, avatar_url?: string | null, deletion_scheduled_at?: string | null, deletion_effective_at?: string | null } };

export type GetMyAuditEventsQueryVariables = Exact<{
  where?: InputMaybe<User_Audit_Events_Bool_Exp>;
  order_by?: InputMaybe<Array<User_Audit_Events_Order_By> | User_Audit_Events_Order_By>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetMyAuditEventsQuery = { __typename?: 'query_root', user_audit_events: Array<{ __typename?: 'user_audit_events', id: any, category: string, action: string, actor_kind: string, actor_id?: any | null, ip_address?: string | null, country_code?: string | null, user_agent?: string | null, metadata: any, created_at: any }>, user_audit_events_aggregate: { __typename?: 'user_audit_events_aggregate', aggregate?: { __typename?: 'user_audit_events_aggregate_fields', count: number } | null } };

export const ChatMessageFragmentDoc = gql`
    fragment ChatMessage on messages {
  id
  conversation_id
  turn_id
  seq
  role
  kind
  status
  parts
  text
  created_at
}
    `;
export const ChatTurnStateFragmentDoc = gql`
    fragment ChatTurnState on turns {
  id
  status
  stop_reason
  error
  charged_mc
  created_at
}
    `;
export const AssistantScheduleRowFragmentDoc = gql`
    fragment AssistantScheduleRow on assistant_schedules {
  id
  conversation_id
  title
  task
  asset_ids
  cadence
  weekday
  month_day
  at_time
  timezone
  max_run_mc
  max_month_mc
  status
  paused_reason
  next_run_at
  last_run_at
  month_spent_mc
  last_status
}
    `;
export const ChangePasswordDocument = gql`
    mutation ChangePassword($current_password: String!, $new_password: String!) {
  change_password(
    current_password: $current_password
    new_password: $new_password
  ) {
    success
    message
  }
}
    `;
export const ChangeNameDocument = gql`
    mutation ChangeName($name: String!) {
  change_name(name: $name) {
    success
    message
    name
  }
}
    `;
export const RequestAvatarUploadDocument = gql`
    mutation RequestAvatarUpload($filename: String!, $content_type: String!) {
  request_avatar_upload(filename: $filename, content_type: $content_type) {
    success
    upload_url
    asset_url
    key
    max_size
  }
}
    `;
export const ChangeAvatarDocument = gql`
    mutation ChangeAvatar($avatar_url: String!) {
  change_avatar(avatar_url: $avatar_url) {
    success
    message
    avatar_url
  }
}
    `;
export const WatchAccountRegionDocument = gql`
    subscription WatchAccountRegion {
  users(limit: 1) {
    country
    country_source
    locale
  }
}
    `;
export const SetAccountCountryDocument = gql`
    mutation SetAccountCountry($country: String!) {
  update_users(where: {}, _set: {country: $country}) {
    affected_rows
  }
}
    `;
export const SetAccountLocaleDocument = gql`
    mutation SetAccountLocale($locale: String!) {
  update_users(where: {}, _set: {locale: $locale}) {
    affected_rows
  }
}
    `;
export const RequestAccountDeletionDocument = gql`
    mutation RequestAccountDeletion {
  request_account_deletion {
    success
    message
    expires_at
  }
}
    `;
export const ConfirmAccountDeletionDocument = gql`
    mutation ConfirmAccountDeletion($token: String!) {
  confirm_account_deletion(token: $token) {
    success
    message
    effective_at
  }
}
    `;
export const CancelAccountDeletionDocument = gql`
    mutation CancelAccountDeletion {
  cancel_account_deletion {
    success
    message
  }
}
    `;
export const GetMyAffiliateCodesDocument = gql`
    query GetMyAffiliateCodes {
  affiliate_codes(order_by: {created_at: desc}) {
    id
    code
    is_primary
    redirect_path
    created_at
  }
}
    `;
export const GetMyAffiliateDocument = gql`
    query GetMyAffiliate {
  affiliates(limit: 1) {
    id
    commission_percent
    is_active
    codes(order_by: {created_at: desc}) {
      id
      code
      is_primary
      redirect_path
      created_at
    }
  }
}
    `;
export const GetAffiliateTermsDocument = gql`
    query GetAffiliateTerms {
  affiliate_terms_by_pk(slug: "standard") {
    commission_percent
  }
}
    `;
export const AddAffiliateCodeDocument = gql`
    mutation AddAffiliateCode($code: String!, $redirect_path: String) {
  add_affiliate_code(code: $code, redirect_path: $redirect_path) {
    success
    code_id
  }
}
    `;
export const EnsureAffiliateDocument = gql`
    mutation EnsureAffiliate {
  ensure_affiliate {
    success
    affiliate_id
  }
}
    `;
export const GetMyReferralsDocument = gql`
    query GetMyReferrals {
  get_my_referrals {
    total_referrals
    active_referrals
    total_commission_cents
    referrals {
      user_id
      email
      name
      signed_up_at
      purchases
      credits_bought
      commission_cents
    }
  }
}
    `;
export const GetMyStorageUsageDocument = gql`
    query GetMyStorageUsage {
  assets_aggregate {
    aggregate {
      sum {
        size_bytes
      }
      count
    }
  }
  projects_aggregate {
    aggregate {
      sum {
        size_bytes
      }
    }
  }
  user_storage_quotas {
    tier_slug
    purchased_mc
    tier_until
    tier_storage_bytes
    extra_storage_bytes
    max_storage_bytes
    max_upload_bytes
    next_tier_purchased_mc
    next_tier_storage_bytes
  }
}
    `;
export const GetAssetThumbnailDocument = gql`
    query GetAssetThumbnail($id: uuid!) {
  assets_by_pk(id: $id) {
    id
    type
    url
    thumbnail_url
    preview_frames
  }
}
    `;
export const GetAssetThumbnailsByIdsDocument = gql`
    query GetAssetThumbnailsByIds($ids: [uuid!]!) {
  assets(where: {id: {_in: $ids}}) {
    id
    type
    url
    thumbnail_url
    preview_frames
  }
}
    `;
export const GetUserAssetsDocument = gql`
    query GetUserAssets($where: assets_bool_exp = {}, $limit: Int = 20, $offset: Int = 0) {
  assets(
    where: $where
    order_by: [{last_used_at: desc}, {created_at: desc}, {id: desc}]
    limit: $limit
    offset: $offset
  ) {
    id
    type
    url
    thumbnail_url
    preview_frames
    duration_sec
    metadata
    tags
    created_at
    last_used_at
    pipeline_run_id
  }
  assets_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export const GetAssetTagsDocument = gql`
    query GetAssetTags($where: asset_tags_bool_exp = {}, $limit: Int!, $offset: Int!) {
  asset_tags(
    where: $where
    distinct_on: tag
    order_by: {tag: asc}
    limit: $limit
    offset: $offset
  ) {
    tag
  }
  asset_tags_aggregate(where: $where) {
    aggregate {
      count(columns: tag, distinct: true)
    }
  }
}
    `;
export const GetAssetTagCountsDocument = gql`
    query GetAssetTagCounts($where: asset_tag_counts_bool_exp = {}, $limit: Int!, $offset: Int!) {
  asset_tag_counts(
    where: $where
    order_by: [{asset_count: desc}, {tag: asc}, {type: asc}]
    limit: $limit
    offset: $offset
  ) {
    tag
    type
    asset_count
  }
  asset_tag_counts_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export const RequestUploadDocument = gql`
    mutation RequestUpload($filename: String!, $content_type: String!) {
  request_upload(filename: $filename, content_type: $content_type) {
    upload_url
    asset_url
    key
  }
}
    `;
export const RequestMultipartUploadDocument = gql`
    mutation RequestMultipartUpload($filename: String!, $content_type: String!, $total_size: bigint!, $part_size: bigint) {
  request_multipart_upload(
    filename: $filename
    content_type: $content_type
    total_size: $total_size
    part_size: $part_size
  ) {
    upload_id
    key
    asset_url
    part_size
    part_urls {
      part_number
      url
    }
  }
}
    `;
export const CompleteMultipartUploadDocument = gql`
    mutation CompleteMultipartUpload($upload_id: String!, $key: String!, $content_type: String!, $parts: [multipart_part_input!]!, $tags: [String!] = []) {
  complete_multipart_upload(
    upload_id: $upload_id
    key: $key
    content_type: $content_type
    parts: $parts
    tags: $tags
  ) {
    id
    type
    url
    tags
    created_at
  }
}
    `;
export const AbortMultipartUploadDocument = gql`
    mutation AbortMultipartUpload($upload_id: String!, $key: String!) {
  abort_multipart_upload(upload_id: $upload_id, key: $key) {
    success
  }
}
    `;
export const CreateAssetDocument = gql`
    mutation CreateAsset($key: String!, $tags: [String!] = []) {
  create_asset(key: $key, tags: $tags) {
    id
    type
    url
    tags
    created_at
  }
}
    `;
export const ImportMediaUrlDocument = gql`
    mutation ImportMediaURL($url: String!, $tags: [String!] = []) {
  import_media_url(url: $url, tags: $tags) {
    import_id
    status
  }
}
    `;
export const CancelMediaImportDocument = gql`
    mutation CancelMediaImport($importId: String!) {
  cancel_media_import(import_id: $importId) {
    import_id
    status
  }
}
    `;
export const DismissAssetImportDocument = gql`
    mutation DismissAssetImport($id: uuid!) {
  update_asset_imports(where: {id: {_eq: $id}}, _set: {dismissed_at: "now()"}) {
    affected_rows
  }
}
    `;
export const AssetImportStatusDocument = gql`
    query AssetImportStatus($id: uuid!) {
  asset_imports_by_pk(id: $id) {
    id
    status
    phase
    bytes
    total_bytes
    code
    error
    asset_id
    asset {
      url
      type
      thumbnail_url
      duration_sec
      size_bytes
    }
    finished_at
  }
}
    `;
export const UserAssetImportsDocument = gql`
    query UserAssetImports($limit: Int = 10, $failedSince: timestamptz!) {
  asset_imports(
    where: {_or: [{finished_at: {_is_null: true}}, {status: {_eq: "failed"}, finished_at: {_gte: $failedSince}, dismissed_at: {_is_null: true}}]}
    order_by: {started_at: desc}
    limit: $limit
  ) {
    id
    source_url
    status
    phase
    bytes
    total_bytes
    code
    error
    asset_id
    started_at
    finished_at
  }
}
    `;
export const DeleteAssetActionDocument = gql`
    mutation DeleteAssetAction($id: uuid!) {
  delete_asset(id: $id) {
    success
  }
}
    `;
export const UpdateAssetTagsDocument = gql`
    mutation UpdateAssetTags($id: uuid!, $tags: [String!]!) {
  update_assets_by_pk(pk_columns: {id: $id}, _set: {tags: $tags}) {
    id
    tags
  }
}
    `;
export const GetConversationsDocument = gql`
    query GetConversations($limit: Int!, $offset: Int!, $where: conversations_bool_exp, $order_by: [conversations_order_by!]) {
  conversations(
    where: $where
    order_by: $order_by
    limit: $limit
    offset: $offset
  ) {
    id
    title
    last_line
    last_message_at
    created_at
    archived_at
    last_seen_at
    status
    files
    credits_mc
  }
  conversations_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export const WatchConversationListDocument = gql`
    subscription WatchConversationList($limit: Int!) {
  conversations(
    where: {archived_at: {_is_null: true}}
    order_by: [{last_message_at: desc}]
    limit: $limit
  ) {
    id
    title
    last_line
    last_message_at
    last_seen_at
    status
  }
}
    `;
export const GetConversationDocument = gql`
    query GetConversation($id: uuid!) {
  conversations_by_pk(id: $id) {
    id
    title
    archived_at
    last_seen_at
    created_at
  }
}
    `;
export const WatchConversationDocument = gql`
    subscription WatchConversation($id: uuid!) {
  conversations_by_pk(id: $id) {
    id
    title
    archived_at
  }
}
    `;
export const GetMessagesDocument = gql`
    query GetMessages($conversation_id: uuid!, $before_seq: bigint, $limit: Int!) {
  messages(
    where: {conversation_id: {_eq: $conversation_id}, seq: {_lt: $before_seq}}
    order_by: [{seq: desc}]
    limit: $limit
  ) {
    ...ChatMessage
  }
}
    ${ChatMessageFragmentDoc}`;
export const GetChatFileMessagesDocument = gql`
    query GetChatFileMessages($conversation_id: uuid!, $matches: [messages_bool_exp!]!, $limit: Int!) {
  messages(
    where: {conversation_id: {_eq: $conversation_id}, role: {_eq: "user"}, _or: $matches}
    order_by: [{seq: asc}]
    limit: $limit
  ) {
    ...ChatMessage
  }
}
    ${ChatMessageFragmentDoc}`;
export const WatchMessagesDocument = gql`
    subscription WatchMessages($conversation_id: uuid!, $after_seq: bigint!) {
  messages_stream(
    cursor: [{initial_value: {seq: $after_seq}, ordering: ASC}]
    batch_size: 20
    where: {conversation_id: {_eq: $conversation_id}}
  ) {
    ...ChatMessage
  }
}
    ${ChatMessageFragmentDoc}`;
export const WatchChatPlansDocument = gql`
    subscription WatchChatPlans($conversation_id: uuid!) {
  messages(
    where: {conversation_id: {_eq: $conversation_id}, kind: {_eq: "plan"}}
    order_by: [{seq: asc}]
  ) {
    ...ChatMessage
  }
}
    ${ChatMessageFragmentDoc}`;
export const AssistantAnswerScheduleDocument = gql`
    mutation AssistantAnswerSchedule($message_id: uuid!, $approve: Boolean!) {
  assistant_answer_schedule(message_id: $message_id, approve: $approve) {
    message_id
    status
    schedule_id
  }
}
    `;
export const WatchScheduleReviewsDocument = gql`
    subscription WatchScheduleReviews($ids: [uuid!]!) {
  messages(
    where: {id: {_in: $ids}, parts: {_contains: [{type: "schedule_request"}]}}
    order_by: [{seq: asc}]
  ) {
    ...ChatMessage
  }
}
    ${ChatMessageFragmentDoc}`;
export const WatchMessageUpdatesDocument = gql`
    subscription WatchMessageUpdates($ids: [uuid!]!) {
  messages(where: {id: {_in: $ids}}, order_by: [{seq: asc}]) {
    ...ChatMessage
  }
}
    ${ChatMessageFragmentDoc}`;
export const WatchTurnChunksDocument = gql`
    subscription WatchTurnChunks($turn_id: uuid!, $after_seq: Int = -1) {
  message_chunks_stream(
    cursor: [{initial_value: {seq: $after_seq}, ordering: ASC}]
    batch_size: 50
    where: {turn_id: {_eq: $turn_id}}
  ) {
    seq
    text
  }
}
    `;
export const GetTurnChunksDocument = gql`
    query GetTurnChunks($turn_id: uuid!, $after_seq: Int!) {
  message_chunks(
    where: {turn_id: {_eq: $turn_id}, seq: {_gt: $after_seq}}
    order_by: [{seq: asc}]
    limit: 50
  ) {
    seq
    text
  }
}
    `;
export const GetLatestTurnDocument = gql`
    query GetLatestTurn($conversation_id: uuid!) {
  turns(
    where: {conversation_id: {_eq: $conversation_id}}
    order_by: [{created_at: desc}]
    limit: 1
  ) {
    ...ChatTurnState
  }
}
    ${ChatTurnStateFragmentDoc}`;
export const GetFailedTurnsDocument = gql`
    query GetFailedTurns($ids: [uuid!]!) {
  turns(where: {id: {_in: $ids}, status: {_eq: "failed"}}) {
    id
    error
  }
}
    `;
export const WatchLatestTurnDocument = gql`
    subscription WatchLatestTurn($conversation_id: uuid!) {
  turns(
    where: {conversation_id: {_eq: $conversation_id}}
    order_by: [{created_at: desc}]
    limit: 1
  ) {
    ...ChatTurnState
    finished_at
  }
}
    ${ChatTurnStateFragmentDoc}`;
export const AssistantSendMessageDocument = gql`
    mutation AssistantSendMessage($conversation_id: uuid, $text: String!, $asset_ids: [uuid!], $style_kit_id: uuid, $references: jsonb, $idempotency_key: String!) {
  assistant_send_message(
    conversation_id: $conversation_id
    text: $text
    asset_ids: $asset_ids
    style_kit_id: $style_kit_id
    references: $references
    idempotency_key: $idempotency_key
  ) {
    conversation_id
    message_id
    turn_id
  }
}
    `;
export const AssistantCancelTurnDocument = gql`
    mutation AssistantCancelTurn($turn_id: uuid!) {
  assistant_cancel_turn(turn_id: $turn_id) {
    success
  }
}
    `;
export const AssistantAnswerPlanDocument = gql`
    mutation AssistantAnswerPlan($plan_message_id: uuid!, $approve: Boolean!, $idempotency_key: String!) {
  assistant_answer_plan(
    plan_message_id: $plan_message_id
    approve: $approve
    idempotency_key: $idempotency_key
  ) {
    plan_message_id
    status
    price_changed
  }
}
    `;
export const AssistantAnswerPlanRevisionDocument = gql`
    mutation AssistantAnswerPlanRevision($plan_message_id: uuid!, $approve: Boolean!, $idempotency_key: String!, $plan_revision: String!) {
  assistant_answer_plan(
    plan_message_id: $plan_message_id
    approve: $approve
    idempotency_key: $idempotency_key
    plan_revision: $plan_revision
  ) {
    plan_message_id
    status
    price_changed
  }
}
    `;
export const AssistantStopPlanDocument = gql`
    mutation AssistantStopPlan($plan_message_id: uuid!) {
  assistant_stop_plan(plan_message_id: $plan_message_id) {
    status
  }
}
    `;
export const AssistantEditCheckpointDocument = gql`
    mutation AssistantEditCheckpoint($plan_message_id: uuid!, $approve: Boolean!, $note: String, $approved_keyframe_urls: [String!]) {
  assistant_edit_checkpoint(
    plan_message_id: $plan_message_id
    approve: $approve
    note: $note
    approved_keyframe_urls: $approved_keyframe_urls
  ) {
    plan_message_id
    status
  }
}
    `;
export const AssistantEditOverageDocument = gql`
    mutation AssistantEditOverage($plan_message_id: uuid!, $request_id: String!, $approve: Boolean!, $additional_cap_mc: Int, $note: String) {
  assistant_edit_overage(
    plan_message_id: $plan_message_id
    request_id: $request_id
    approve: $approve
    additional_cap_mc: $additional_cap_mc
    note: $note
  ) {
    plan_message_id
    status
  }
}
    `;
export const AssistantPatchProjectDocument = gql`
    mutation AssistantPatchProject($project_id: uuid!, $ops: jsonb!, $idempotency_key: String) {
  assistant_patch_project(
    project_id: $project_id
    ops: $ops
    idempotency_key: $idempotency_key
  ) {
    run_id
    project_id
    audio_only
    status
  }
}
    `;
export const AssistantRollbackProjectDocument = gql`
    mutation AssistantRollbackProject($project_id: uuid!, $version: Int!, $idempotency_key: String) {
  assistant_rollback_project(
    project_id: $project_id
    version: $version
    idempotency_key: $idempotency_key
  ) {
    run_id
    project_id
    version
    status
  }
}
    `;
export const AssistantChangeStepFilesDocument = gql`
    mutation AssistantChangeStepFiles($plan_message_id: uuid!, $step: String!, $numbers: [Int!]!) {
  assistant_change_step_files(
    plan_message_id: $plan_message_id
    step: $step
    numbers: $numbers
  ) {
    status
  }
}
    `;
export const AssistantStepModelsDocument = gql`
    query AssistantStepModels($plan_message_id: uuid!, $step: String!) {
  assistant_step_models(plan_message_id: $plan_message_id, step: $step) {
    plan_message_id
    step
    pipeline
    current_model
    routed_model
    routed_model_label
    group_size
    options {
      slug
      label
      provider
      description
      is_auto
      routed_model
      routed_model_label
      estimate_mc
      ceiling_mc
      partial
      compatible
      incompatible_reason
      may_refuse
      over_plan_limit
    }
  }
}
    `;
export const AssistantChangeStepModelDocument = gql`
    mutation AssistantChangeStepModel($plan_message_id: uuid!, $step: String!, $model: String!) {
  assistant_change_step_model(
    plan_message_id: $plan_message_id
    step: $step
    model: $model
  ) {
    plan_message_id
    status
  }
}
    `;
export const WatchChatRunsDocument = gql`
    subscription WatchChatRuns($conversation_id: uuid!) {
  pipeline_runs(
    where: {conversation_id: {_eq: $conversation_id}}
    order_by: [{created_at: asc}]
  ) {
    id
    status
    parent_run_id
    plan_message_id
    plan_step
    error_message
    credits_charged
    agent_actual_credits_mc
    envelope_breakdown
    output_video_url: output(path: "video_url")
    output_image_url: output(path: "image_url")
    created_at
    started_at
    completed_at
    progress: output(path: "_progress")
    review_pass: output(path: "pass")
    review_summary: output(path: "summary")
    review_unmet: output(path: "unmet")
    review_findings: output(path: "findings")
    review_kept: output(path: "kept")
    review_why: output(path: "why")
    notice: output(path: "notice")
    pipeline {
      slug
      name
      cancellable
    }
    assets {
      id
      type
      url
      thumbnail_url
      duration_sec
      meta: metadata(path: "meta")
    }
  }
}
    `;
export const GetChatRunsDocument = gql`
    query GetChatRuns($conversation_id: uuid!) {
  pipeline_runs(
    where: {conversation_id: {_eq: $conversation_id}}
    order_by: [{created_at: asc}]
  ) {
    id
    status
    parent_run_id
    plan_message_id
    plan_step
    error_message
    credits_charged
    agent_actual_credits_mc
    envelope_breakdown
    output_video_url: output(path: "video_url")
    output_image_url: output(path: "image_url")
    created_at
    started_at
    completed_at
    progress: output(path: "_progress")
    review_pass: output(path: "pass")
    review_summary: output(path: "summary")
    review_unmet: output(path: "unmet")
    review_findings: output(path: "findings")
    review_kept: output(path: "kept")
    review_why: output(path: "why")
    notice: output(path: "notice")
    pipeline {
      slug
      name
      cancellable
    }
    assets {
      id
      type
      url
      thumbnail_url
      duration_sec
      meta: metadata(path: "meta")
    }
  }
}
    `;
export const AssistantTranscribeDocument = gql`
    mutation AssistantTranscribe($audio: String!, $mime_type: String!) {
  assistant_transcribe(audio: $audio, mime_type: $mime_type) {
    text
  }
}
    `;
export const RenameConversationDocument = gql`
    mutation RenameConversation($id: uuid!, $title: String!) {
  update_conversations_by_pk(pk_columns: {id: $id}, _set: {title: $title}) {
    id
    title
  }
}
    `;
export const ArchiveConversationDocument = gql`
    mutation ArchiveConversation($id: uuid!, $archived_at: timestamptz) {
  update_conversations_by_pk(
    pk_columns: {id: $id}
    _set: {archived_at: $archived_at}
  ) {
    id
    archived_at
  }
}
    `;
export const DeleteConversationDocument = gql`
    mutation DeleteConversation($id: uuid!) {
  delete_conversations_by_pk(id: $id) {
    id
  }
}
    `;
export const MarkConversationSeenDocument = gql`
    mutation MarkConversationSeen($id: uuid!) {
  update_conversations_by_pk(pk_columns: {id: $id}, _set: {last_seen_at: "now()"}) {
    id
  }
}
    `;
export const GetAssistantSettingsDocument = gql`
    query GetAssistantSettings {
  assistant_settings {
    memory_enabled
    no_ask_mc
    plan_cap_mc
  }
  assistant_memory(order_by: [{created_at: desc}, {id: asc}]) {
    id
    text
    created_at
  }
  schedules: assistant_schedules_aggregate {
    aggregate {
      count
    }
  }
  paused_schedules: assistant_schedules_aggregate(
    where: {status: {_eq: "paused"}}
  ) {
    aggregate {
      count
    }
  }
  next_schedule: assistant_schedules(
    where: {status: {_eq: "active"}}
    order_by: [{next_run_at: asc}]
    limit: 1
  ) {
    next_run_at
    timezone
  }
}
    `;
export const GetHouseStyleDocument = gql`
    query GetHouseStyle {
  assistant_settings {
    memory_enabled
  }
  assistant_memory(order_by: [{created_at: desc}, {id: asc}]) {
    id
    text
    created_at
  }
}
    `;
export const SaveAssistantLimitsDocument = gql`
    mutation SaveAssistantLimits($no_ask_mc: bigint!, $plan_cap_mc: bigint!) {
  insert_assistant_settings_one(
    object: {no_ask_mc: $no_ask_mc, plan_cap_mc: $plan_cap_mc}
    on_conflict: {constraint: assistant_settings_pkey, update_columns: [no_ask_mc, plan_cap_mc]}
  ) {
    memory_enabled
    no_ask_mc
    plan_cap_mc
  }
}
    `;
export const SetAssistantMemoryDocument = gql`
    mutation SetAssistantMemory($memory_enabled: Boolean!) {
  insert_assistant_settings_one(
    object: {memory_enabled: $memory_enabled}
    on_conflict: {constraint: assistant_settings_pkey, update_columns: [memory_enabled]}
  ) {
    memory_enabled
    no_ask_mc
    plan_cap_mc
  }
}
    `;
export const ForgetFactDocument = gql`
    mutation ForgetFact($id: uuid!) {
  delete_assistant_memory(where: {id: {_eq: $id}}) {
    affected_rows
  }
}
    `;
export const UndoSavedFactDocument = gql`
    mutation UndoSavedFact($id: uuid!, $expected_text: String!) {
  delete_assistant_memory(where: {id: {_eq: $id}, text: {_eq: $expected_text}}) {
    affected_rows
  }
}
    `;
export const GetAssistantSchedulesDocument = gql`
    query GetAssistantSchedules {
  assistant_schedules(order_by: [{created_at: asc}]) {
    ...AssistantScheduleRow
  }
}
    ${AssistantScheduleRowFragmentDoc}`;
export const GetAssistantScheduleOfChatDocument = gql`
    query GetAssistantScheduleOfChat($conversation_id: uuid!) {
  assistant_schedules(where: {conversation_id: {_eq: $conversation_id}}, limit: 1) {
    ...AssistantScheduleRow
  }
}
    ${AssistantScheduleRowFragmentDoc}`;
export const AssistantSaveScheduleDocument = gql`
    mutation AssistantSaveSchedule($id: uuid, $title: String!, $task: String!, $asset_ids: [uuid!], $cadence: String!, $weekday: Int, $month_day: Int, $at_time: String!, $timezone: String!, $max_run_mc: Int!, $max_month_mc: Int!) {
  assistant_save_schedule(
    id: $id
    title: $title
    task: $task
    asset_ids: $asset_ids
    cadence: $cadence
    weekday: $weekday
    month_day: $month_day
    at_time: $at_time
    timezone: $timezone
    max_run_mc: $max_run_mc
    max_month_mc: $max_month_mc
  ) {
    id
    status
    next_run_at
  }
}
    `;
export const AssistantPauseScheduleDocument = gql`
    mutation AssistantPauseSchedule($id: uuid!) {
  update_assistant_schedules_by_pk(
    pk_columns: {id: $id}
    _set: {status: "paused", paused_reason: "person", next_run_at: null}
  ) {
    id
    status
  }
}
    `;
export const AssistantSetScheduleStatusDocument = gql`
    mutation AssistantSetScheduleStatus($id: uuid!, $status: String!) {
  assistant_set_schedule_status(id: $id, status: $status) {
    id
    status
    next_run_at
  }
}
    `;
export const AssistantDeleteScheduleDocument = gql`
    mutation AssistantDeleteSchedule($id: uuid!) {
  delete_assistant_schedules_by_pk(id: $id) {
    id
  }
}
    `;
export const AssistantRunScheduleDocument = gql`
    mutation AssistantRunSchedule($id: uuid!) {
  assistant_run_schedule(id: $id) {
    conversation_id
    turn_id
  }
}
    `;
export const ForgetAllFactsDocument = gql`
    mutation ForgetAllFacts {
  delete_assistant_memory(where: {}) {
    affected_rows
  }
}
    `;
export const GetSavedFactsDocument = gql`
    query GetSavedFacts($ids: [uuid!]!) {
  assistant_memory(where: {id: {_in: $ids}}) {
    id
    text
  }
}
    `;
export const GetMessageRatingsDocument = gql`
    query GetMessageRatings($conversation_id: uuid!) {
  message_ratings(where: {message: {conversation_id: {_eq: $conversation_id}}}) {
    message_id
    rating
  }
}
    `;
export const RateMessageDocument = gql`
    mutation RateMessage($message_id: uuid!, $rating: String!) {
  insert_message_ratings_one(
    object: {message_id: $message_id, rating: $rating}
    on_conflict: {constraint: message_ratings_pkey, update_columns: [rating]}
  ) {
    message_id
    rating
  }
}
    `;
export const ClearMessageRatingDocument = gql`
    mutation ClearMessageRating($message_id: uuid!) {
  delete_message_ratings(where: {message_id: {_eq: $message_id}}) {
    affected_rows
  }
}
    `;
export const GetChatProjectsDocument = gql`
    query GetChatProjects($chat_id: uuid!) {
  projects(where: {chat_id: {_eq: $chat_id}}, order_by: [{created_at: asc}]) {
    id
    chat_id
    size_bytes
    created_at
    updated_at
    view
  }
}
    `;
export const GetProjectDocument = gql`
    query GetProject($id: uuid!) {
  projects_by_pk(id: $id) {
    id
    chat_id
    size_bytes
    created_at
    updated_at
    view
  }
}
    `;
export const DeleteProjectDocument = gql`
    mutation DeleteProject($id: uuid!) {
  delete_projects_by_pk(id: $id) {
    id
  }
}
    `;
export const LoginDocument = gql`
    mutation Login($email: String!, $password: String!, $referral_code: String) {
  login(email: $email, password: $password, referral_code: $referral_code) {
    success
    message
    token
  }
}
    `;
export const CreateAuthHandoffCodeDocument = gql`
    mutation CreateAuthHandoffCode($redirect_uri: String!, $code_challenge: String!) {
  create_auth_handoff_code(
    redirect_uri: $redirect_uri
    code_challenge: $code_challenge
  ) {
    code
    expires_at
  }
}
    `;
export const ExchangeAuthHandoffCodeDocument = gql`
    mutation ExchangeAuthHandoffCode($code: String!, $redirect_uri: String!, $code_verifier: String!) {
  exchange_auth_handoff_code(
    code: $code
    redirect_uri: $redirect_uri
    code_verifier: $code_verifier
  ) {
    token
    expires_at
  }
}
    `;
export const LogoutDocument = gql`
    mutation Logout {
  logout {
    success
  }
}
    `;
export const InitVerificationFlowDocument = gql`
    mutation InitVerificationFlow($email: String, $force: Boolean) {
  init_verification_flow(email: $email, force: $force) {
    id
    csrf_token
  }
}
    `;
export const SubmitVerificationCodeDocument = gql`
    mutation SubmitVerificationCode($flowId: String!, $code: String!, $csrf_token: String!) {
  submit_verification_code(flowId: $flowId, code: $code, csrf_token: $csrf_token) {
    success
    message
  }
}
    `;
export const RequestPasswordResetDocument = gql`
    mutation RequestPasswordReset($email: String!) {
  request_password_reset(email: $email) {
    success
    message
  }
}
    `;
export const ResetPasswordDocument = gql`
    mutation ResetPassword($email: String!, $code: String!, $newPassword: String!) {
  reset_password(email: $email, code: $code, newPassword: $newPassword) {
    success
    message
  }
}
    `;
export const GetCreditPacksDocument = gql`
    query GetCreditPacks {
  credit_packs(order_by: {sort_order: asc}) {
    id
    slug
    name
    sort_order
    translations {
      locale
      name
    }
    versions(where: {is_current: {_eq: true}}, limit: 1) {
      id
      price_cents
      credits
    }
  }
}
    `;
export const GetStorageTiersDocument = gql`
    query GetStorageTiers {
  storage_tiers(order_by: {min_purchased_mc: asc}) {
    slug
    min_purchased_mc
    max_storage_bytes
    max_upload_bytes
  }
}
    `;
export const GetWelcomeGrantDocument = gql`
    query GetWelcomeGrant {
  welcome_grants_by_pk(slug: "signup") {
    credits_mc
  }
}
    `;
export const GetLocalizedPricesDocument = gql`
    query GetLocalizedPrices($country: String!) {
  localized_product_prices(where: {country: {_eq: $country}}) {
    product_kind
    product_slug
    country
    currency
    usd_price_cents
    converted_price
  }
  countries(order_by: {name: asc}) {
    code
    name
    currency
  }
}
    `;
export const GetCreditBalanceDocument = gql`
    query GetCreditBalance {
  get_credit_balance {
    balance
    reserved
    available
  }
}
    `;
export const GetCreditHistoryDocument = gql`
    query GetCreditHistory {
  get_credit_history {
    type
    amount
    description
    created_at
    pipeline_run_id
    pipeline_slug
    pipeline_name
    status
    reservation_mc
    conversation_id
  }
}
    `;
export const CreatePaymentDocument = gql`
    mutation CreatePayment($provider: String!, $attempt_id: uuid!, $credit_pack_slug: String!, $currency_id: String, $country: String) {
  create_payment(
    provider: $provider
    attempt_id: $attempt_id
    credit_pack_slug: $credit_pack_slug
    currency_id: $currency_id
    country: $country
  ) {
    success
    payment_id
    deposit_address
    expected_usdt
    credits
    bonus_credits
    network
    currency_id
    expires_at
    provider
    status
    asset
    amount
    remaining_amount
    payment_uri
    qr_code_data_url
    top_up_payment_uri
    top_up_qr_code_data_url
    required_confirmations
    confirmations
    amount_paid_usdt
    granted_at
    tx_hash
    currency
    detail
  }
}
    `;
export const GetExpiringCreditsDocument = gql`
    query GetExpiringCredits {
  user_credit_balance_breakdown {
    retry_mc
    expiring_mc
    next_expiry_at
  }
}
    `;
export const GetCryptoPaymentCurrenciesDocument = gql`
    query GetCryptoPaymentCurrencies($provider: String!) {
  crypto_payment_currencies(
    where: {enabled: {_eq: true}, provider: {_eq: $provider}}
    order_by: {sort_order: asc}
  ) {
    currency_id
    network
    asset
    label
    decimals
    min_usdt
  }
}
    `;
export const GetPaymentDocument = gql`
    query GetPayment($provider: String!, $id: uuid!) {
  get_payment_status(provider: $provider, payment_id: $id) {
    success
    payment_id
    provider
    status
    credits
    bonus_credits
    expected_usdt
    amount_paid_usdt
    deposit_address
    currency_id
    network
    expires_at
    granted_at
    tx_hash
    asset
    amount
    remaining_amount
    payment_uri
    qr_code_data_url
    top_up_payment_uri
    top_up_qr_code_data_url
    required_confirmations
    confirmations
    currency
    detail
  }
}
    `;
export const GetPaymentsDocument = gql`
    query GetPayments($limit: Int = 50, $offset: Int = 0) {
  payments(limit: $limit, offset: $offset) {
    payment_id
    provider
    kind
    status
    credits
    amount
    currency
    expires_at
    granted_at
    created_at
  }
}
    `;
export const ProviderTermsDocument = gql`
    query ProviderTerms {
  providers(where: {terms_url: {_is_null: false}}, order_by: {label: asc}) {
    slug
    label
    terms_url
    acceptable_use_url
    privacy_url
    terms_verified_at
  }
}
    `;
export const ModelsDocument = gql`
    query Models {
  models(order_by: {sort_order: asc, slug: asc}) {
    slug
    provider
    label
    public_name
    aliases
    provider_info {
      label
    }
    description
    long_description
    icon_url
    poster_url
    max_input_images
    featured
    quality_score
    sort_order
    capabilities {
      capability_slug
    }
    content_restrictions(order_by: {restriction_slug: asc}) {
      restriction_slug
      source_url
      restriction {
        description
      }
    }
    pipeline_models(order_by: {sort_order: asc}) {
      pipeline_slug
      sort_order
      input_schema
      auto_route_order
    }
    translations {
      locale
      description
      long_description
    }
  }
}
    `;
export const GetNotificationsDocument = gql`
    query GetNotifications($limit: Int!, $offset: Int!) {
  notifications(order_by: {created_at: desc}, limit: $limit, offset: $offset) {
    id
    type
    title
    body
    metadata
    read
    created_at
  }
  unread: notifications_aggregate(where: {read: {_eq: false}}) {
    aggregate {
      count
    }
  }
}
    `;
export const MarkNotificationReadDocument = gql`
    mutation MarkNotificationRead($id: uuid!) {
  update_notifications_by_pk(pk_columns: {id: $id}, _set: {read: true}) {
    id
    read
  }
}
    `;
export const MarkAllNotificationsReadDocument = gql`
    mutation MarkAllNotificationsRead {
  update_notifications(where: {read: {_eq: false}}, _set: {read: true}) {
    affected_rows
  }
}
    `;
export const GetCheckoutProvidersDocument = gql`
    query GetCheckoutProviders($country: String!, $platform: String!, $locale: String!) {
  resolve_payment_providers(
    args: {p_country: $country, p_platform: $platform, p_locale: $locale}
  ) {
    slug
    kind
    label
    description
    fee_bps
    price_source
    sort_order
  }
}
    `;
export const GetPipelinesDocument = gql`
    query GetPipelines {
  pipelines(
    where: {is_active: {_eq: true}, internal: {_eq: false}}
    order_by: {sort_order: asc}
  ) {
    id
    slug
    name
    description
    category
    icon_url
    preview_url
    providers
    models
    input_schema
    parameter_aliases(where: {side: {_eq: "input"}}) {
      alias
      name
      value_map
      number_scale
      numeric_string
    }
    ui_schema
    output_schema
    seo_content
    seo_faq
    tags
    hints
    cancellable
    api_only
    translations {
      locale
      name
      description
      seo_content
      seo_faq
      hints
      form_i18n
    }
    shares(
      where: {featured_rank: {_is_null: false}, status: {_eq: "active"}, visibility: {_eq: "public"}}
      order_by: [{featured_rank: asc}, {created_at: asc}]
    ) {
      id
      slug
      title
      caption
      content
      content_kind
      inputs
      model_slug
      model {
        slug
        label
        public_name
      }
      media(order_by: {position: asc}) {
        role
        kind
        url
        poster_url
      }
      translations {
        locale
        title
        caption
      }
    }
  }
}
    `;
export const GetPipelineSlugAliasesDocument = gql`
    query GetPipelineSlugAliases {
  pipeline_slug_aliases(order_by: {slug: asc}) {
    slug
    pipeline_slug
  }
}
    `;
export const GetPipelinesListDocument = gql`
    query GetPipelinesList($limit: Int = 20, $offset: Int = 0) {
  pipelines(
    where: {is_active: {_eq: true}, internal: {_eq: false}}
    order_by: {sort_order: asc}
    limit: $limit
    offset: $offset
  ) {
    id
    slug
    name
    description
    category
    icon_url
    preview_url
    providers
    models
    tags
    hints
    cancellable
    api_only
  }
}
    `;
export const SearchPipelinesDocument = gql`
    query SearchPipelines($limit: Int = 20, $offset: Int = 0, $search: String = "%%") {
  pipelines(
    where: {_and: [{is_active: {_eq: true}}, {internal: {_eq: false}}, {_or: [{name: {_ilike: $search}}, {description: {_ilike: $search}}, {category: {_ilike: $search}}, {translations: {_or: [{name: {_ilike: $search}}, {description: {_ilike: $search}}]}}]}]}
    order_by: [{sort_order: asc}, {slug: asc}]
    limit: $limit
    offset: $offset
  ) {
    id
    slug
    name
    description
    category
    icon_url
    preview_url
    providers
    models
    tags
    hints
    cancellable
    translations {
      locale
      name
      description
    }
  }
  pipelines_aggregate(
    where: {_and: [{is_active: {_eq: true}}, {internal: {_eq: false}}, {_or: [{name: {_ilike: $search}}, {description: {_ilike: $search}}, {category: {_ilike: $search}}, {translations: {_or: [{name: {_ilike: $search}}, {description: {_ilike: $search}}]}}]}]}
  ) {
    aggregate {
      count
    }
  }
}
    `;
export const GetPipelineBySlugDocument = gql`
    query GetPipelineBySlug($slug: String!) {
  pipelines(
    where: {slug: {_eq: $slug}, is_active: {_eq: true}, internal: {_eq: false}}
    limit: 1
  ) {
    id
    slug
    name
    description
    category
    icon_url
    preview_url
    providers
    models
    input_schema
    parameter_aliases(where: {side: {_eq: "input"}}) {
      alias
      name
      value_map
      number_scale
      numeric_string
    }
    ui_schema
    output_schema
    tags
    hints
    cancellable
    translations {
      locale
      name
      description
      form_i18n
    }
  }
}
    `;
export const EstimatePipelineCostDocument = gql`
    query EstimatePipelineCost($pipeline_slug: String!, $input: jsonb!) {
  estimate_pipeline_cost(pipeline_slug: $pipeline_slug, input: $input) {
    pipeline_slug
    reservation_mc
    estimated_mc
    is_metered
    estimate_is_partial
    ceiling_mc
    length_unknown
    routed_model
    routed_reason_code
    routed_reason_params
    incompatible_models
    model_input_schema
  }
}
    `;
export const PipelineModelsDocument = gql`
    query PipelineModels($slug: String!) {
  pipeline_models(
    where: {pipeline_slug: {_eq: $slug}}
    order_by: {sort_order: asc}
  ) {
    model_slug
    sort_order
    input_schema
    auto_route_order
    model {
      slug
      label
      public_name
      description
      long_description
      provider
      quality_score
      capabilities {
        capability_slug
      }
      provider_info {
        label
      }
      icon_url
      translations {
        locale
        description
      }
    }
  }
}
    `;
export const PipelinePricingDocument = gql`
    query PipelinePricing {
  pipeline_pricing {
    slug
    from_mc
    to_mc
    metered
    estimate_is_partial
  }
}
    `;
export const RunPipelineDocument = gql`
    mutation RunPipeline($pipeline_slug: String!, $input: jsonb!) {
  run_pipeline(pipeline_slug: $pipeline_slug, input: $input) {
    run_id
    workflow_id
  }
}
    `;
export const ImprovePromptDocument = gql`
    mutation ImprovePrompt($pipeline: String!, $text: String!, $model: String, $mode: String, $references: [String!]) {
  improve_prompt(
    pipeline: $pipeline
    text: $text
    model: $model
    mode: $mode
    references: $references
  ) {
    text
  }
}
    `;
export const CancelPipelineRunDocument = gql`
    mutation CancelPipelineRun($run_id: String!) {
  cancel_pipeline_run(run_id: $run_id) {
    success
  }
}
    `;
export const GetPipelineRunDocument = gql`
    query GetPipelineRun($id: uuid!) {
  pipeline_runs_by_pk(id: $id) {
    id
    status
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    started_at
    created_at
    completed_at
    share_token
    share_watermark
    conversation_id
    pipeline_name
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
      translations {
        locale
        name
      }
    }
    assets {
      id
      type
      url
      thumbnail_url
      created_at
    }
    workflow_execution {
      status
      start_time
      close_time
    }
  }
}
    `;
export const GetDashboardRunDocument = gql`
    query GetDashboardRun($id: uuid!) {
  pipeline_runs_by_pk(id: $id) {
    id
    status
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    started_at
    created_at
    completed_at
    share_token
    share_watermark
    conversation_id
    conversation {
      id
      title
    }
    pipeline_name
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
      translations {
        locale
        name
      }
    }
    assets {
      id
      type
      url
      thumbnail_url
      created_at
    }
    workflow_execution {
      status
      start_time
      close_time
    }
  }
}
    `;
export const GetPipelineRunsDocument = gql`
    query GetPipelineRuns($limit: Int = 12, $offset: Int = 0, $where: pipeline_runs_bool_exp = {}) {
  pipeline_runs(
    order_by: {created_at: desc}
    limit: $limit
    offset: $offset
    where: $where
  ) {
    id
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
      translations {
        locale
        name
      }
    }
    pipeline_name
    status
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    started_at
    created_at
    completed_at
    share_token
    share_watermark
    conversation_id
    workflow_execution {
      status
      start_time
      close_time
    }
  }
  pipeline_runs_aggregate(where: $where) {
    aggregate {
      count
    }
  }
  completed: pipeline_runs_aggregate(
    where: {_and: [$where, {status: {_eq: "completed"}}]}
  ) {
    aggregate {
      count
      sum {
        credits_charged
      }
    }
  }
  charged: pipeline_runs_aggregate(
    where: {_and: [$where, {status: {_in: ["completed", "cancelled"]}}]}
  ) {
    aggregate {
      sum {
        credits_charged
        agent_actual_credits_mc
      }
    }
  }
}
    `;
export const GetDashboardRunsDocument = gql`
    query GetDashboardRuns($limit: Int = 12, $offset: Int = 0, $where: pipeline_runs_bool_exp = {}) {
  pipeline_runs(
    order_by: {created_at: desc}
    limit: $limit
    offset: $offset
    where: $where
  ) {
    id
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
      translations {
        locale
        name
      }
    }
    pipeline_name
    status
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    started_at
    created_at
    completed_at
    share_token
    share_watermark
    conversation_id
    conversation {
      id
      title
    }
    workflow_execution {
      status
      start_time
      close_time
    }
  }
  pipeline_runs_aggregate(where: $where) {
    aggregate {
      count
    }
  }
  completed: pipeline_runs_aggregate(
    where: {_and: [$where, {status: {_eq: "completed"}}]}
  ) {
    aggregate {
      count
      sum {
        credits_charged
      }
    }
  }
  charged: pipeline_runs_aggregate(
    where: {_and: [$where, {status: {_in: ["completed", "cancelled"]}}]}
  ) {
    aggregate {
      sum {
        credits_charged
        agent_actual_credits_mc
      }
    }
  }
}
    `;
export const GetPipelineRunsBySlugDocument = gql`
    query GetPipelineRunsBySlug($slug: String!, $limit: Int = 10, $offset: Int = 0) {
  pipeline_runs(
    where: {pipeline: {slug: {_eq: $slug}}}
    order_by: {created_at: desc}
    limit: $limit
    offset: $offset
  ) {
    id
    status
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
    }
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    started_at
    created_at
    completed_at
    share_token
    share_watermark
    conversation_id
    conversation {
      id
      title
    }
    assets {
      id
      type
      url
      thumbnail_url
    }
    workflow_execution {
      status
      start_time
      close_time
    }
  }
  pipeline_runs_aggregate(where: {pipeline: {slug: {_eq: $slug}}}) {
    aggregate {
      count
    }
  }
}
    `;
export const GetActivePipelineRunsDocument = gql`
    query GetActivePipelineRuns {
  pipeline_runs(
    where: {status: {_in: ["pending", "running"]}, internal: {_eq: false}}
    order_by: {created_at: desc}
    limit: 10
  ) {
    id
    status
    created_at
    pipeline {
      name
      slug
      cancellable
    }
  }
  active_count: pipeline_runs_aggregate(
    where: {status: {_in: ["pending", "running"]}, internal: {_eq: false}}
  ) {
    aggregate {
      count
    }
  }
}
    `;
export const SetRunShareDocument = gql`
    mutation SetRunShare($id: uuid!, $token: uuid, $watermark: Boolean!) {
  update_pipeline_runs_by_pk(
    pk_columns: {id: $id}
    _set: {share_token: $token, share_watermark: $watermark}
  ) {
    id
    share_token
    share_watermark
  }
}
    `;
export const GetDispatchBlocksDocument = gql`
    query GetDispatchBlocks {
  dispatch_blocks {
    id
    pipeline_slug
    user_id
    reason
    created_at
  }
}
    `;
export const GetShareDocument = gql`
    query GetShare($slug: String!) {
  shares(where: {slug: {_eq: $slug}, status: {_eq: "active"}}, limit: 1) {
    id
    slug
    title
    caption
    content
    content_kind
    inputs
    model_slug
    model {
      slug
      label
      public_name
    }
    credits_mc
    ceiling_mc
    media(order_by: {position: asc}) {
      role
      kind
      url
      poster_url
      width
      height
      duration_sec
    }
    translations {
      locale
      title
      caption
    }
    is_official
    visibility
    watermark
    published_at
    pipeline {
      slug
      name
      translations {
        locale
        name
      }
    }
  }
}
    `;
export const OfficialSharesDocument = gql`
    query OfficialShares {
  shares(
    where: {is_official: {_eq: true}, visibility: {_eq: "public"}, status: {_eq: "active"}}
    order_by: {published_at: desc}
  ) {
    slug
    updated_at
    translations {
      locale
    }
  }
}
    `;
export const GetMyStyleKitsDocument = gql`
    query GetMyStyleKits($where: style_kits_bool_exp = {}, $limit: Int = 20, $offset: Int = 0) {
  style_kits(
    where: $where
    order_by: [{is_builtin: desc}, {sort_order: asc}, {updated_at: desc}]
    limit: $limit
    offset: $offset
  ) {
    id
    slug
    name
    summary
    category
    input_mode
    style_markdown
    reference_asset_ids
    source_project_id
    is_builtin
    preview_poster_url
    preview_video_url
    before_poster_url
    before_video_url
    prompt_hint
    featured
    tags
    i18n
    example_slug
    sort_order
    created_at
    updated_at
  }
  style_kits_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export const GetAvailableStyleKitsDocument = gql`
    query GetAvailableStyleKits($limit: Int = 50, $offset: Int = 0) {
  style_kits(
    order_by: [{is_builtin: desc}, {sort_order: asc}, {updated_at: desc}]
    limit: $limit
    offset: $offset
  ) {
    id
    slug
    name
    summary
    category
    input_mode
    style_markdown
    reference_asset_ids
    source_project_id
    is_builtin
    preview_poster_url
    preview_video_url
    before_poster_url
    before_video_url
    prompt_hint
    featured
    tags
    i18n
    example_slug
    sort_order
    created_at
    updated_at
  }
}
    `;
export const GetBuiltinStylePresetsDocument = gql`
    query GetBuiltinStylePresets {
  style_kits(where: {is_builtin: {_eq: true}}, order_by: [{sort_order: asc}]) {
    id
    slug
    name
    summary
    category
    input_mode
    preview_poster_url
    preview_video_url
    before_poster_url
    before_video_url
    prompt_hint
    featured
    tags
    i18n
    example_slug
    is_builtin
    sort_order
  }
}
    `;
export const GetStyleKitByIdDocument = gql`
    query GetStyleKitById($id: uuid!) {
  style_kits_by_pk(id: $id) {
    id
    slug
    name
    summary
    category
    input_mode
    style_markdown
    reference_asset_ids
    source_project_id
    is_builtin
    preview_poster_url
    preview_video_url
    before_poster_url
    before_video_url
    prompt_hint
    featured
    tags
    i18n
    example_slug
    sort_order
    created_at
    updated_at
  }
}
    `;
export const CreateStyleKitDocument = gql`
    mutation CreateStyleKit($object: style_kits_insert_input!) {
  insert_style_kits_one(object: $object) {
    id
    slug
    name
    summary
    category
    input_mode
    style_markdown
    reference_asset_ids
    source_project_id
    is_builtin
    preview_poster_url
    preview_video_url
    before_poster_url
    before_video_url
    prompt_hint
    featured
    tags
    i18n
    example_slug
    sort_order
    created_at
    updated_at
  }
}
    `;
export const UpdateStyleKitDocument = gql`
    mutation UpdateStyleKit($id: uuid!, $set: style_kits_set_input!) {
  update_style_kits_by_pk(pk_columns: {id: $id}, _set: $set) {
    id
    slug
    name
    summary
    category
    input_mode
    style_markdown
    reference_asset_ids
    source_project_id
    is_builtin
    preview_poster_url
    preview_video_url
    before_poster_url
    before_video_url
    prompt_hint
    featured
    tags
    i18n
    example_slug
    sort_order
    created_at
    updated_at
  }
}
    `;
export const DeleteStyleKitDocument = gql`
    mutation DeleteStyleKit($id: uuid!) {
  delete_style_kits_by_pk(id: $id) {
    id
  }
}
    `;
export const WatchPipelineRunDocument = gql`
    subscription WatchPipelineRun($run_id: uuid!) {
  pipeline_runs_by_pk(id: $run_id) {
    id
    status
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    created_at
    completed_at
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
    }
    assets {
      id
      type
      url
      thumbnail_url
    }
  }
}
    `;
export const WatchActivePipelineRunsDocument = gql`
    subscription WatchActivePipelineRuns {
  pipeline_runs(
    where: {status: {_in: ["pending", "running"]}, internal: {_eq: false}}
    order_by: {created_at: desc}
    limit: 10
  ) {
    id
    status
    created_at
    pipeline {
      name
      slug
    }
  }
}
    `;
export const WatchPipelineRunsBySlugDocument = gql`
    subscription WatchPipelineRunsBySlug($slug: String!, $limit: Int = 10, $offset: Int = 0) {
  pipeline_runs(
    where: {pipeline: {slug: {_eq: $slug}}}
    order_by: {created_at: desc}
    limit: $limit
    offset: $offset
  ) {
    id
    status
    pipeline {
      name
      slug
      output_schema
      input_schema
      parameter_aliases(where: {side: {_eq: "input"}}) {
        alias
        name
        value_map
        number_scale
        numeric_string
      }
      ui_schema
      cancellable
    }
    input
    output
    error_message
    credits_charged
    parent_run_id
    agent_actual_credits_mc
    created_at
    completed_at
    share_token
    share_watermark
    assets {
      id
      type
      url
      thumbnail_url
    }
  }
}
    `;
export const WatchPipelineRunCountBySlugDocument = gql`
    subscription WatchPipelineRunCountBySlug($slug: String!) {
  pipeline_runs_aggregate(where: {pipeline: {slug: {_eq: $slug}}}) {
    aggregate {
      count
    }
  }
}
    `;
export const WatchNotificationsDocument = gql`
    subscription WatchNotifications($limit: Int!) {
  notifications(order_by: {created_at: desc}, limit: $limit) {
    id
    type
    title
    body
    metadata
    read
    created_at
  }
}
    `;
export const WatchBillingUpdatesDocument = gql`
    subscription WatchBillingUpdates {
  users(limit: 1) {
    updated_at
  }
}
    `;
export const GetMyApiKeysDocument = gql`
    query GetMyApiKeys($limit: Int!, $offset: Int!) {
  personal_access_tokens(
    order_by: [{created_at: desc}, {id: desc}]
    limit: $limit
    offset: $offset
  ) {
    id
    name
    scopes
    last_used_at
    created_at
    expires_at
    revoked_at
    credit_limit_mc
    reset_period
    window_start
    window_used_mc
    window_reserved_mc
    lifetime_used_mc
  }
  personal_access_tokens_aggregate {
    aggregate {
      count
    }
  }
}
    `;
export const CreatePersonalAccessTokenDocument = gql`
    mutation CreatePersonalAccessToken($name: String!, $scopes: [String!], $creditLimit: Int, $resetPeriod: String, $expiresInDays: Int) {
  create_personal_access_token(
    name: $name
    scopes: $scopes
    credit_limit: $creditLimit
    reset_period: $resetPeriod
    expires_in_days: $expiresInDays
  ) {
    success
    id
    token
    jti
    expires_at
  }
}
    `;
export const RevokePersonalAccessTokenDocument = gql`
    mutation RevokePersonalAccessToken($id: uuid!) {
  revoke_personal_access_token(id: $id) {
    success
    revoked_at
  }
}
    `;
export const GetCurrentUserDocument = gql`
    query GetCurrentUser {
  current_user {
    id
    email
    name
    email_verified
    avatar_url
    deletion_scheduled_at
    deletion_effective_at
  }
}
    `;
export const GetMyAuditEventsDocument = gql`
    query GetMyAuditEvents($where: user_audit_events_bool_exp, $order_by: [user_audit_events_order_by!], $limit: Int!, $offset: Int!) {
  user_audit_events(
    where: $where
    order_by: $order_by
    limit: $limit
    offset: $offset
  ) {
    id
    category
    action
    actor_kind
    actor_id
    ip_address
    country_code
    user_agent
    metadata
    created_at
  }
  user_audit_events_aggregate(where: $where) {
    aggregate {
      count
    }
  }
}
    `;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    ChangePassword(variables: ChangePasswordMutationVariables, options?: C): Promise<ChangePasswordMutation> {
      return requester<ChangePasswordMutation, ChangePasswordMutationVariables>(ChangePasswordDocument, variables, options) as Promise<ChangePasswordMutation>;
    },
    ChangeName(variables: ChangeNameMutationVariables, options?: C): Promise<ChangeNameMutation> {
      return requester<ChangeNameMutation, ChangeNameMutationVariables>(ChangeNameDocument, variables, options) as Promise<ChangeNameMutation>;
    },
    RequestAvatarUpload(variables: RequestAvatarUploadMutationVariables, options?: C): Promise<RequestAvatarUploadMutation> {
      return requester<RequestAvatarUploadMutation, RequestAvatarUploadMutationVariables>(RequestAvatarUploadDocument, variables, options) as Promise<RequestAvatarUploadMutation>;
    },
    ChangeAvatar(variables: ChangeAvatarMutationVariables, options?: C): Promise<ChangeAvatarMutation> {
      return requester<ChangeAvatarMutation, ChangeAvatarMutationVariables>(ChangeAvatarDocument, variables, options) as Promise<ChangeAvatarMutation>;
    },
    WatchAccountRegion(variables?: WatchAccountRegionSubscriptionVariables, options?: C): AsyncIterable<WatchAccountRegionSubscription> {
      return requester<WatchAccountRegionSubscription, WatchAccountRegionSubscriptionVariables>(WatchAccountRegionDocument, variables, options) as AsyncIterable<WatchAccountRegionSubscription>;
    },
    SetAccountCountry(variables: SetAccountCountryMutationVariables, options?: C): Promise<SetAccountCountryMutation> {
      return requester<SetAccountCountryMutation, SetAccountCountryMutationVariables>(SetAccountCountryDocument, variables, options) as Promise<SetAccountCountryMutation>;
    },
    SetAccountLocale(variables: SetAccountLocaleMutationVariables, options?: C): Promise<SetAccountLocaleMutation> {
      return requester<SetAccountLocaleMutation, SetAccountLocaleMutationVariables>(SetAccountLocaleDocument, variables, options) as Promise<SetAccountLocaleMutation>;
    },
    RequestAccountDeletion(variables?: RequestAccountDeletionMutationVariables, options?: C): Promise<RequestAccountDeletionMutation> {
      return requester<RequestAccountDeletionMutation, RequestAccountDeletionMutationVariables>(RequestAccountDeletionDocument, variables, options) as Promise<RequestAccountDeletionMutation>;
    },
    ConfirmAccountDeletion(variables: ConfirmAccountDeletionMutationVariables, options?: C): Promise<ConfirmAccountDeletionMutation> {
      return requester<ConfirmAccountDeletionMutation, ConfirmAccountDeletionMutationVariables>(ConfirmAccountDeletionDocument, variables, options) as Promise<ConfirmAccountDeletionMutation>;
    },
    CancelAccountDeletion(variables?: CancelAccountDeletionMutationVariables, options?: C): Promise<CancelAccountDeletionMutation> {
      return requester<CancelAccountDeletionMutation, CancelAccountDeletionMutationVariables>(CancelAccountDeletionDocument, variables, options) as Promise<CancelAccountDeletionMutation>;
    },
    GetMyAffiliateCodes(variables?: GetMyAffiliateCodesQueryVariables, options?: C): Promise<GetMyAffiliateCodesQuery> {
      return requester<GetMyAffiliateCodesQuery, GetMyAffiliateCodesQueryVariables>(GetMyAffiliateCodesDocument, variables, options) as Promise<GetMyAffiliateCodesQuery>;
    },
    GetMyAffiliate(variables?: GetMyAffiliateQueryVariables, options?: C): Promise<GetMyAffiliateQuery> {
      return requester<GetMyAffiliateQuery, GetMyAffiliateQueryVariables>(GetMyAffiliateDocument, variables, options) as Promise<GetMyAffiliateQuery>;
    },
    GetAffiliateTerms(variables?: GetAffiliateTermsQueryVariables, options?: C): Promise<GetAffiliateTermsQuery> {
      return requester<GetAffiliateTermsQuery, GetAffiliateTermsQueryVariables>(GetAffiliateTermsDocument, variables, options) as Promise<GetAffiliateTermsQuery>;
    },
    AddAffiliateCode(variables: AddAffiliateCodeMutationVariables, options?: C): Promise<AddAffiliateCodeMutation> {
      return requester<AddAffiliateCodeMutation, AddAffiliateCodeMutationVariables>(AddAffiliateCodeDocument, variables, options) as Promise<AddAffiliateCodeMutation>;
    },
    EnsureAffiliate(variables?: EnsureAffiliateMutationVariables, options?: C): Promise<EnsureAffiliateMutation> {
      return requester<EnsureAffiliateMutation, EnsureAffiliateMutationVariables>(EnsureAffiliateDocument, variables, options) as Promise<EnsureAffiliateMutation>;
    },
    GetMyReferrals(variables?: GetMyReferralsQueryVariables, options?: C): Promise<GetMyReferralsQuery> {
      return requester<GetMyReferralsQuery, GetMyReferralsQueryVariables>(GetMyReferralsDocument, variables, options) as Promise<GetMyReferralsQuery>;
    },
    GetMyStorageUsage(variables?: GetMyStorageUsageQueryVariables, options?: C): Promise<GetMyStorageUsageQuery> {
      return requester<GetMyStorageUsageQuery, GetMyStorageUsageQueryVariables>(GetMyStorageUsageDocument, variables, options) as Promise<GetMyStorageUsageQuery>;
    },
    GetAssetThumbnail(variables: GetAssetThumbnailQueryVariables, options?: C): Promise<GetAssetThumbnailQuery> {
      return requester<GetAssetThumbnailQuery, GetAssetThumbnailQueryVariables>(GetAssetThumbnailDocument, variables, options) as Promise<GetAssetThumbnailQuery>;
    },
    GetAssetThumbnailsByIds(variables: GetAssetThumbnailsByIdsQueryVariables, options?: C): Promise<GetAssetThumbnailsByIdsQuery> {
      return requester<GetAssetThumbnailsByIdsQuery, GetAssetThumbnailsByIdsQueryVariables>(GetAssetThumbnailsByIdsDocument, variables, options) as Promise<GetAssetThumbnailsByIdsQuery>;
    },
    GetUserAssets(variables?: GetUserAssetsQueryVariables, options?: C): Promise<GetUserAssetsQuery> {
      return requester<GetUserAssetsQuery, GetUserAssetsQueryVariables>(GetUserAssetsDocument, variables, options) as Promise<GetUserAssetsQuery>;
    },
    GetAssetTags(variables: GetAssetTagsQueryVariables, options?: C): Promise<GetAssetTagsQuery> {
      return requester<GetAssetTagsQuery, GetAssetTagsQueryVariables>(GetAssetTagsDocument, variables, options) as Promise<GetAssetTagsQuery>;
    },
    GetAssetTagCounts(variables: GetAssetTagCountsQueryVariables, options?: C): Promise<GetAssetTagCountsQuery> {
      return requester<GetAssetTagCountsQuery, GetAssetTagCountsQueryVariables>(GetAssetTagCountsDocument, variables, options) as Promise<GetAssetTagCountsQuery>;
    },
    RequestUpload(variables: RequestUploadMutationVariables, options?: C): Promise<RequestUploadMutation> {
      return requester<RequestUploadMutation, RequestUploadMutationVariables>(RequestUploadDocument, variables, options) as Promise<RequestUploadMutation>;
    },
    RequestMultipartUpload(variables: RequestMultipartUploadMutationVariables, options?: C): Promise<RequestMultipartUploadMutation> {
      return requester<RequestMultipartUploadMutation, RequestMultipartUploadMutationVariables>(RequestMultipartUploadDocument, variables, options) as Promise<RequestMultipartUploadMutation>;
    },
    CompleteMultipartUpload(variables: CompleteMultipartUploadMutationVariables, options?: C): Promise<CompleteMultipartUploadMutation> {
      return requester<CompleteMultipartUploadMutation, CompleteMultipartUploadMutationVariables>(CompleteMultipartUploadDocument, variables, options) as Promise<CompleteMultipartUploadMutation>;
    },
    AbortMultipartUpload(variables: AbortMultipartUploadMutationVariables, options?: C): Promise<AbortMultipartUploadMutation> {
      return requester<AbortMultipartUploadMutation, AbortMultipartUploadMutationVariables>(AbortMultipartUploadDocument, variables, options) as Promise<AbortMultipartUploadMutation>;
    },
    CreateAsset(variables: CreateAssetMutationVariables, options?: C): Promise<CreateAssetMutation> {
      return requester<CreateAssetMutation, CreateAssetMutationVariables>(CreateAssetDocument, variables, options) as Promise<CreateAssetMutation>;
    },
    ImportMediaURL(variables: ImportMediaUrlMutationVariables, options?: C): Promise<ImportMediaUrlMutation> {
      return requester<ImportMediaUrlMutation, ImportMediaUrlMutationVariables>(ImportMediaUrlDocument, variables, options) as Promise<ImportMediaUrlMutation>;
    },
    CancelMediaImport(variables: CancelMediaImportMutationVariables, options?: C): Promise<CancelMediaImportMutation> {
      return requester<CancelMediaImportMutation, CancelMediaImportMutationVariables>(CancelMediaImportDocument, variables, options) as Promise<CancelMediaImportMutation>;
    },
    DismissAssetImport(variables: DismissAssetImportMutationVariables, options?: C): Promise<DismissAssetImportMutation> {
      return requester<DismissAssetImportMutation, DismissAssetImportMutationVariables>(DismissAssetImportDocument, variables, options) as Promise<DismissAssetImportMutation>;
    },
    AssetImportStatus(variables: AssetImportStatusQueryVariables, options?: C): Promise<AssetImportStatusQuery> {
      return requester<AssetImportStatusQuery, AssetImportStatusQueryVariables>(AssetImportStatusDocument, variables, options) as Promise<AssetImportStatusQuery>;
    },
    UserAssetImports(variables: UserAssetImportsQueryVariables, options?: C): Promise<UserAssetImportsQuery> {
      return requester<UserAssetImportsQuery, UserAssetImportsQueryVariables>(UserAssetImportsDocument, variables, options) as Promise<UserAssetImportsQuery>;
    },
    DeleteAssetAction(variables: DeleteAssetActionMutationVariables, options?: C): Promise<DeleteAssetActionMutation> {
      return requester<DeleteAssetActionMutation, DeleteAssetActionMutationVariables>(DeleteAssetActionDocument, variables, options) as Promise<DeleteAssetActionMutation>;
    },
    UpdateAssetTags(variables: UpdateAssetTagsMutationVariables, options?: C): Promise<UpdateAssetTagsMutation> {
      return requester<UpdateAssetTagsMutation, UpdateAssetTagsMutationVariables>(UpdateAssetTagsDocument, variables, options) as Promise<UpdateAssetTagsMutation>;
    },
    GetConversations(variables: GetConversationsQueryVariables, options?: C): Promise<GetConversationsQuery> {
      return requester<GetConversationsQuery, GetConversationsQueryVariables>(GetConversationsDocument, variables, options) as Promise<GetConversationsQuery>;
    },
    WatchConversationList(variables: WatchConversationListSubscriptionVariables, options?: C): AsyncIterable<WatchConversationListSubscription> {
      return requester<WatchConversationListSubscription, WatchConversationListSubscriptionVariables>(WatchConversationListDocument, variables, options) as AsyncIterable<WatchConversationListSubscription>;
    },
    GetConversation(variables: GetConversationQueryVariables, options?: C): Promise<GetConversationQuery> {
      return requester<GetConversationQuery, GetConversationQueryVariables>(GetConversationDocument, variables, options) as Promise<GetConversationQuery>;
    },
    WatchConversation(variables: WatchConversationSubscriptionVariables, options?: C): AsyncIterable<WatchConversationSubscription> {
      return requester<WatchConversationSubscription, WatchConversationSubscriptionVariables>(WatchConversationDocument, variables, options) as AsyncIterable<WatchConversationSubscription>;
    },
    GetMessages(variables: GetMessagesQueryVariables, options?: C): Promise<GetMessagesQuery> {
      return requester<GetMessagesQuery, GetMessagesQueryVariables>(GetMessagesDocument, variables, options) as Promise<GetMessagesQuery>;
    },
    GetChatFileMessages(variables: GetChatFileMessagesQueryVariables, options?: C): Promise<GetChatFileMessagesQuery> {
      return requester<GetChatFileMessagesQuery, GetChatFileMessagesQueryVariables>(GetChatFileMessagesDocument, variables, options) as Promise<GetChatFileMessagesQuery>;
    },
    WatchMessages(variables: WatchMessagesSubscriptionVariables, options?: C): AsyncIterable<WatchMessagesSubscription> {
      return requester<WatchMessagesSubscription, WatchMessagesSubscriptionVariables>(WatchMessagesDocument, variables, options) as AsyncIterable<WatchMessagesSubscription>;
    },
    WatchChatPlans(variables: WatchChatPlansSubscriptionVariables, options?: C): AsyncIterable<WatchChatPlansSubscription> {
      return requester<WatchChatPlansSubscription, WatchChatPlansSubscriptionVariables>(WatchChatPlansDocument, variables, options) as AsyncIterable<WatchChatPlansSubscription>;
    },
    AssistantAnswerSchedule(variables: AssistantAnswerScheduleMutationVariables, options?: C): Promise<AssistantAnswerScheduleMutation> {
      return requester<AssistantAnswerScheduleMutation, AssistantAnswerScheduleMutationVariables>(AssistantAnswerScheduleDocument, variables, options) as Promise<AssistantAnswerScheduleMutation>;
    },
    WatchScheduleReviews(variables: WatchScheduleReviewsSubscriptionVariables, options?: C): AsyncIterable<WatchScheduleReviewsSubscription> {
      return requester<WatchScheduleReviewsSubscription, WatchScheduleReviewsSubscriptionVariables>(WatchScheduleReviewsDocument, variables, options) as AsyncIterable<WatchScheduleReviewsSubscription>;
    },
    WatchMessageUpdates(variables: WatchMessageUpdatesSubscriptionVariables, options?: C): AsyncIterable<WatchMessageUpdatesSubscription> {
      return requester<WatchMessageUpdatesSubscription, WatchMessageUpdatesSubscriptionVariables>(WatchMessageUpdatesDocument, variables, options) as AsyncIterable<WatchMessageUpdatesSubscription>;
    },
    WatchTurnChunks(variables: WatchTurnChunksSubscriptionVariables, options?: C): AsyncIterable<WatchTurnChunksSubscription> {
      return requester<WatchTurnChunksSubscription, WatchTurnChunksSubscriptionVariables>(WatchTurnChunksDocument, variables, options) as AsyncIterable<WatchTurnChunksSubscription>;
    },
    GetTurnChunks(variables: GetTurnChunksQueryVariables, options?: C): Promise<GetTurnChunksQuery> {
      return requester<GetTurnChunksQuery, GetTurnChunksQueryVariables>(GetTurnChunksDocument, variables, options) as Promise<GetTurnChunksQuery>;
    },
    GetLatestTurn(variables: GetLatestTurnQueryVariables, options?: C): Promise<GetLatestTurnQuery> {
      return requester<GetLatestTurnQuery, GetLatestTurnQueryVariables>(GetLatestTurnDocument, variables, options) as Promise<GetLatestTurnQuery>;
    },
    GetFailedTurns(variables: GetFailedTurnsQueryVariables, options?: C): Promise<GetFailedTurnsQuery> {
      return requester<GetFailedTurnsQuery, GetFailedTurnsQueryVariables>(GetFailedTurnsDocument, variables, options) as Promise<GetFailedTurnsQuery>;
    },
    WatchLatestTurn(variables: WatchLatestTurnSubscriptionVariables, options?: C): AsyncIterable<WatchLatestTurnSubscription> {
      return requester<WatchLatestTurnSubscription, WatchLatestTurnSubscriptionVariables>(WatchLatestTurnDocument, variables, options) as AsyncIterable<WatchLatestTurnSubscription>;
    },
    AssistantSendMessage(variables: AssistantSendMessageMutationVariables, options?: C): Promise<AssistantSendMessageMutation> {
      return requester<AssistantSendMessageMutation, AssistantSendMessageMutationVariables>(AssistantSendMessageDocument, variables, options) as Promise<AssistantSendMessageMutation>;
    },
    AssistantCancelTurn(variables: AssistantCancelTurnMutationVariables, options?: C): Promise<AssistantCancelTurnMutation> {
      return requester<AssistantCancelTurnMutation, AssistantCancelTurnMutationVariables>(AssistantCancelTurnDocument, variables, options) as Promise<AssistantCancelTurnMutation>;
    },
    AssistantAnswerPlan(variables: AssistantAnswerPlanMutationVariables, options?: C): Promise<AssistantAnswerPlanMutation> {
      return requester<AssistantAnswerPlanMutation, AssistantAnswerPlanMutationVariables>(AssistantAnswerPlanDocument, variables, options) as Promise<AssistantAnswerPlanMutation>;
    },
    AssistantAnswerPlanRevision(variables: AssistantAnswerPlanRevisionMutationVariables, options?: C): Promise<AssistantAnswerPlanRevisionMutation> {
      return requester<AssistantAnswerPlanRevisionMutation, AssistantAnswerPlanRevisionMutationVariables>(AssistantAnswerPlanRevisionDocument, variables, options) as Promise<AssistantAnswerPlanRevisionMutation>;
    },
    AssistantStopPlan(variables: AssistantStopPlanMutationVariables, options?: C): Promise<AssistantStopPlanMutation> {
      return requester<AssistantStopPlanMutation, AssistantStopPlanMutationVariables>(AssistantStopPlanDocument, variables, options) as Promise<AssistantStopPlanMutation>;
    },
    AssistantEditCheckpoint(variables: AssistantEditCheckpointMutationVariables, options?: C): Promise<AssistantEditCheckpointMutation> {
      return requester<AssistantEditCheckpointMutation, AssistantEditCheckpointMutationVariables>(AssistantEditCheckpointDocument, variables, options) as Promise<AssistantEditCheckpointMutation>;
    },
    AssistantEditOverage(variables: AssistantEditOverageMutationVariables, options?: C): Promise<AssistantEditOverageMutation> {
      return requester<AssistantEditOverageMutation, AssistantEditOverageMutationVariables>(AssistantEditOverageDocument, variables, options) as Promise<AssistantEditOverageMutation>;
    },
    AssistantPatchProject(variables: AssistantPatchProjectMutationVariables, options?: C): Promise<AssistantPatchProjectMutation> {
      return requester<AssistantPatchProjectMutation, AssistantPatchProjectMutationVariables>(AssistantPatchProjectDocument, variables, options) as Promise<AssistantPatchProjectMutation>;
    },
    AssistantRollbackProject(variables: AssistantRollbackProjectMutationVariables, options?: C): Promise<AssistantRollbackProjectMutation> {
      return requester<AssistantRollbackProjectMutation, AssistantRollbackProjectMutationVariables>(AssistantRollbackProjectDocument, variables, options) as Promise<AssistantRollbackProjectMutation>;
    },
    AssistantChangeStepFiles(variables: AssistantChangeStepFilesMutationVariables, options?: C): Promise<AssistantChangeStepFilesMutation> {
      return requester<AssistantChangeStepFilesMutation, AssistantChangeStepFilesMutationVariables>(AssistantChangeStepFilesDocument, variables, options) as Promise<AssistantChangeStepFilesMutation>;
    },
    AssistantStepModels(variables: AssistantStepModelsQueryVariables, options?: C): Promise<AssistantStepModelsQuery> {
      return requester<AssistantStepModelsQuery, AssistantStepModelsQueryVariables>(AssistantStepModelsDocument, variables, options) as Promise<AssistantStepModelsQuery>;
    },
    AssistantChangeStepModel(variables: AssistantChangeStepModelMutationVariables, options?: C): Promise<AssistantChangeStepModelMutation> {
      return requester<AssistantChangeStepModelMutation, AssistantChangeStepModelMutationVariables>(AssistantChangeStepModelDocument, variables, options) as Promise<AssistantChangeStepModelMutation>;
    },
    WatchChatRuns(variables: WatchChatRunsSubscriptionVariables, options?: C): AsyncIterable<WatchChatRunsSubscription> {
      return requester<WatchChatRunsSubscription, WatchChatRunsSubscriptionVariables>(WatchChatRunsDocument, variables, options) as AsyncIterable<WatchChatRunsSubscription>;
    },
    GetChatRuns(variables: GetChatRunsQueryVariables, options?: C): Promise<GetChatRunsQuery> {
      return requester<GetChatRunsQuery, GetChatRunsQueryVariables>(GetChatRunsDocument, variables, options) as Promise<GetChatRunsQuery>;
    },
    AssistantTranscribe(variables: AssistantTranscribeMutationVariables, options?: C): Promise<AssistantTranscribeMutation> {
      return requester<AssistantTranscribeMutation, AssistantTranscribeMutationVariables>(AssistantTranscribeDocument, variables, options) as Promise<AssistantTranscribeMutation>;
    },
    RenameConversation(variables: RenameConversationMutationVariables, options?: C): Promise<RenameConversationMutation> {
      return requester<RenameConversationMutation, RenameConversationMutationVariables>(RenameConversationDocument, variables, options) as Promise<RenameConversationMutation>;
    },
    ArchiveConversation(variables: ArchiveConversationMutationVariables, options?: C): Promise<ArchiveConversationMutation> {
      return requester<ArchiveConversationMutation, ArchiveConversationMutationVariables>(ArchiveConversationDocument, variables, options) as Promise<ArchiveConversationMutation>;
    },
    DeleteConversation(variables: DeleteConversationMutationVariables, options?: C): Promise<DeleteConversationMutation> {
      return requester<DeleteConversationMutation, DeleteConversationMutationVariables>(DeleteConversationDocument, variables, options) as Promise<DeleteConversationMutation>;
    },
    MarkConversationSeen(variables: MarkConversationSeenMutationVariables, options?: C): Promise<MarkConversationSeenMutation> {
      return requester<MarkConversationSeenMutation, MarkConversationSeenMutationVariables>(MarkConversationSeenDocument, variables, options) as Promise<MarkConversationSeenMutation>;
    },
    GetAssistantSettings(variables?: GetAssistantSettingsQueryVariables, options?: C): Promise<GetAssistantSettingsQuery> {
      return requester<GetAssistantSettingsQuery, GetAssistantSettingsQueryVariables>(GetAssistantSettingsDocument, variables, options) as Promise<GetAssistantSettingsQuery>;
    },
    GetHouseStyle(variables?: GetHouseStyleQueryVariables, options?: C): Promise<GetHouseStyleQuery> {
      return requester<GetHouseStyleQuery, GetHouseStyleQueryVariables>(GetHouseStyleDocument, variables, options) as Promise<GetHouseStyleQuery>;
    },
    SaveAssistantLimits(variables: SaveAssistantLimitsMutationVariables, options?: C): Promise<SaveAssistantLimitsMutation> {
      return requester<SaveAssistantLimitsMutation, SaveAssistantLimitsMutationVariables>(SaveAssistantLimitsDocument, variables, options) as Promise<SaveAssistantLimitsMutation>;
    },
    SetAssistantMemory(variables: SetAssistantMemoryMutationVariables, options?: C): Promise<SetAssistantMemoryMutation> {
      return requester<SetAssistantMemoryMutation, SetAssistantMemoryMutationVariables>(SetAssistantMemoryDocument, variables, options) as Promise<SetAssistantMemoryMutation>;
    },
    ForgetFact(variables: ForgetFactMutationVariables, options?: C): Promise<ForgetFactMutation> {
      return requester<ForgetFactMutation, ForgetFactMutationVariables>(ForgetFactDocument, variables, options) as Promise<ForgetFactMutation>;
    },
    UndoSavedFact(variables: UndoSavedFactMutationVariables, options?: C): Promise<UndoSavedFactMutation> {
      return requester<UndoSavedFactMutation, UndoSavedFactMutationVariables>(UndoSavedFactDocument, variables, options) as Promise<UndoSavedFactMutation>;
    },
    GetAssistantSchedules(variables?: GetAssistantSchedulesQueryVariables, options?: C): Promise<GetAssistantSchedulesQuery> {
      return requester<GetAssistantSchedulesQuery, GetAssistantSchedulesQueryVariables>(GetAssistantSchedulesDocument, variables, options) as Promise<GetAssistantSchedulesQuery>;
    },
    GetAssistantScheduleOfChat(variables: GetAssistantScheduleOfChatQueryVariables, options?: C): Promise<GetAssistantScheduleOfChatQuery> {
      return requester<GetAssistantScheduleOfChatQuery, GetAssistantScheduleOfChatQueryVariables>(GetAssistantScheduleOfChatDocument, variables, options) as Promise<GetAssistantScheduleOfChatQuery>;
    },
    AssistantSaveSchedule(variables: AssistantSaveScheduleMutationVariables, options?: C): Promise<AssistantSaveScheduleMutation> {
      return requester<AssistantSaveScheduleMutation, AssistantSaveScheduleMutationVariables>(AssistantSaveScheduleDocument, variables, options) as Promise<AssistantSaveScheduleMutation>;
    },
    AssistantPauseSchedule(variables: AssistantPauseScheduleMutationVariables, options?: C): Promise<AssistantPauseScheduleMutation> {
      return requester<AssistantPauseScheduleMutation, AssistantPauseScheduleMutationVariables>(AssistantPauseScheduleDocument, variables, options) as Promise<AssistantPauseScheduleMutation>;
    },
    AssistantSetScheduleStatus(variables: AssistantSetScheduleStatusMutationVariables, options?: C): Promise<AssistantSetScheduleStatusMutation> {
      return requester<AssistantSetScheduleStatusMutation, AssistantSetScheduleStatusMutationVariables>(AssistantSetScheduleStatusDocument, variables, options) as Promise<AssistantSetScheduleStatusMutation>;
    },
    AssistantDeleteSchedule(variables: AssistantDeleteScheduleMutationVariables, options?: C): Promise<AssistantDeleteScheduleMutation> {
      return requester<AssistantDeleteScheduleMutation, AssistantDeleteScheduleMutationVariables>(AssistantDeleteScheduleDocument, variables, options) as Promise<AssistantDeleteScheduleMutation>;
    },
    AssistantRunSchedule(variables: AssistantRunScheduleMutationVariables, options?: C): Promise<AssistantRunScheduleMutation> {
      return requester<AssistantRunScheduleMutation, AssistantRunScheduleMutationVariables>(AssistantRunScheduleDocument, variables, options) as Promise<AssistantRunScheduleMutation>;
    },
    ForgetAllFacts(variables?: ForgetAllFactsMutationVariables, options?: C): Promise<ForgetAllFactsMutation> {
      return requester<ForgetAllFactsMutation, ForgetAllFactsMutationVariables>(ForgetAllFactsDocument, variables, options) as Promise<ForgetAllFactsMutation>;
    },
    GetSavedFacts(variables: GetSavedFactsQueryVariables, options?: C): Promise<GetSavedFactsQuery> {
      return requester<GetSavedFactsQuery, GetSavedFactsQueryVariables>(GetSavedFactsDocument, variables, options) as Promise<GetSavedFactsQuery>;
    },
    GetMessageRatings(variables: GetMessageRatingsQueryVariables, options?: C): Promise<GetMessageRatingsQuery> {
      return requester<GetMessageRatingsQuery, GetMessageRatingsQueryVariables>(GetMessageRatingsDocument, variables, options) as Promise<GetMessageRatingsQuery>;
    },
    RateMessage(variables: RateMessageMutationVariables, options?: C): Promise<RateMessageMutation> {
      return requester<RateMessageMutation, RateMessageMutationVariables>(RateMessageDocument, variables, options) as Promise<RateMessageMutation>;
    },
    ClearMessageRating(variables: ClearMessageRatingMutationVariables, options?: C): Promise<ClearMessageRatingMutation> {
      return requester<ClearMessageRatingMutation, ClearMessageRatingMutationVariables>(ClearMessageRatingDocument, variables, options) as Promise<ClearMessageRatingMutation>;
    },
    GetChatProjects(variables: GetChatProjectsQueryVariables, options?: C): Promise<GetChatProjectsQuery> {
      return requester<GetChatProjectsQuery, GetChatProjectsQueryVariables>(GetChatProjectsDocument, variables, options) as Promise<GetChatProjectsQuery>;
    },
    GetProject(variables: GetProjectQueryVariables, options?: C): Promise<GetProjectQuery> {
      return requester<GetProjectQuery, GetProjectQueryVariables>(GetProjectDocument, variables, options) as Promise<GetProjectQuery>;
    },
    DeleteProject(variables: DeleteProjectMutationVariables, options?: C): Promise<DeleteProjectMutation> {
      return requester<DeleteProjectMutation, DeleteProjectMutationVariables>(DeleteProjectDocument, variables, options) as Promise<DeleteProjectMutation>;
    },
    Login(variables: LoginMutationVariables, options?: C): Promise<LoginMutation> {
      return requester<LoginMutation, LoginMutationVariables>(LoginDocument, variables, options) as Promise<LoginMutation>;
    },
    CreateAuthHandoffCode(variables: CreateAuthHandoffCodeMutationVariables, options?: C): Promise<CreateAuthHandoffCodeMutation> {
      return requester<CreateAuthHandoffCodeMutation, CreateAuthHandoffCodeMutationVariables>(CreateAuthHandoffCodeDocument, variables, options) as Promise<CreateAuthHandoffCodeMutation>;
    },
    ExchangeAuthHandoffCode(variables: ExchangeAuthHandoffCodeMutationVariables, options?: C): Promise<ExchangeAuthHandoffCodeMutation> {
      return requester<ExchangeAuthHandoffCodeMutation, ExchangeAuthHandoffCodeMutationVariables>(ExchangeAuthHandoffCodeDocument, variables, options) as Promise<ExchangeAuthHandoffCodeMutation>;
    },
    Logout(variables?: LogoutMutationVariables, options?: C): Promise<LogoutMutation> {
      return requester<LogoutMutation, LogoutMutationVariables>(LogoutDocument, variables, options) as Promise<LogoutMutation>;
    },
    InitVerificationFlow(variables?: InitVerificationFlowMutationVariables, options?: C): Promise<InitVerificationFlowMutation> {
      return requester<InitVerificationFlowMutation, InitVerificationFlowMutationVariables>(InitVerificationFlowDocument, variables, options) as Promise<InitVerificationFlowMutation>;
    },
    SubmitVerificationCode(variables: SubmitVerificationCodeMutationVariables, options?: C): Promise<SubmitVerificationCodeMutation> {
      return requester<SubmitVerificationCodeMutation, SubmitVerificationCodeMutationVariables>(SubmitVerificationCodeDocument, variables, options) as Promise<SubmitVerificationCodeMutation>;
    },
    RequestPasswordReset(variables: RequestPasswordResetMutationVariables, options?: C): Promise<RequestPasswordResetMutation> {
      return requester<RequestPasswordResetMutation, RequestPasswordResetMutationVariables>(RequestPasswordResetDocument, variables, options) as Promise<RequestPasswordResetMutation>;
    },
    ResetPassword(variables: ResetPasswordMutationVariables, options?: C): Promise<ResetPasswordMutation> {
      return requester<ResetPasswordMutation, ResetPasswordMutationVariables>(ResetPasswordDocument, variables, options) as Promise<ResetPasswordMutation>;
    },
    GetCreditPacks(variables?: GetCreditPacksQueryVariables, options?: C): Promise<GetCreditPacksQuery> {
      return requester<GetCreditPacksQuery, GetCreditPacksQueryVariables>(GetCreditPacksDocument, variables, options) as Promise<GetCreditPacksQuery>;
    },
    GetStorageTiers(variables?: GetStorageTiersQueryVariables, options?: C): Promise<GetStorageTiersQuery> {
      return requester<GetStorageTiersQuery, GetStorageTiersQueryVariables>(GetStorageTiersDocument, variables, options) as Promise<GetStorageTiersQuery>;
    },
    GetWelcomeGrant(variables?: GetWelcomeGrantQueryVariables, options?: C): Promise<GetWelcomeGrantQuery> {
      return requester<GetWelcomeGrantQuery, GetWelcomeGrantQueryVariables>(GetWelcomeGrantDocument, variables, options) as Promise<GetWelcomeGrantQuery>;
    },
    GetLocalizedPrices(variables: GetLocalizedPricesQueryVariables, options?: C): Promise<GetLocalizedPricesQuery> {
      return requester<GetLocalizedPricesQuery, GetLocalizedPricesQueryVariables>(GetLocalizedPricesDocument, variables, options) as Promise<GetLocalizedPricesQuery>;
    },
    GetCreditBalance(variables?: GetCreditBalanceQueryVariables, options?: C): Promise<GetCreditBalanceQuery> {
      return requester<GetCreditBalanceQuery, GetCreditBalanceQueryVariables>(GetCreditBalanceDocument, variables, options) as Promise<GetCreditBalanceQuery>;
    },
    GetCreditHistory(variables?: GetCreditHistoryQueryVariables, options?: C): Promise<GetCreditHistoryQuery> {
      return requester<GetCreditHistoryQuery, GetCreditHistoryQueryVariables>(GetCreditHistoryDocument, variables, options) as Promise<GetCreditHistoryQuery>;
    },
    CreatePayment(variables: CreatePaymentMutationVariables, options?: C): Promise<CreatePaymentMutation> {
      return requester<CreatePaymentMutation, CreatePaymentMutationVariables>(CreatePaymentDocument, variables, options) as Promise<CreatePaymentMutation>;
    },
    GetExpiringCredits(variables?: GetExpiringCreditsQueryVariables, options?: C): Promise<GetExpiringCreditsQuery> {
      return requester<GetExpiringCreditsQuery, GetExpiringCreditsQueryVariables>(GetExpiringCreditsDocument, variables, options) as Promise<GetExpiringCreditsQuery>;
    },
    GetCryptoPaymentCurrencies(variables: GetCryptoPaymentCurrenciesQueryVariables, options?: C): Promise<GetCryptoPaymentCurrenciesQuery> {
      return requester<GetCryptoPaymentCurrenciesQuery, GetCryptoPaymentCurrenciesQueryVariables>(GetCryptoPaymentCurrenciesDocument, variables, options) as Promise<GetCryptoPaymentCurrenciesQuery>;
    },
    GetPayment(variables: GetPaymentQueryVariables, options?: C): Promise<GetPaymentQuery> {
      return requester<GetPaymentQuery, GetPaymentQueryVariables>(GetPaymentDocument, variables, options) as Promise<GetPaymentQuery>;
    },
    GetPayments(variables?: GetPaymentsQueryVariables, options?: C): Promise<GetPaymentsQuery> {
      return requester<GetPaymentsQuery, GetPaymentsQueryVariables>(GetPaymentsDocument, variables, options) as Promise<GetPaymentsQuery>;
    },
    ProviderTerms(variables?: ProviderTermsQueryVariables, options?: C): Promise<ProviderTermsQuery> {
      return requester<ProviderTermsQuery, ProviderTermsQueryVariables>(ProviderTermsDocument, variables, options) as Promise<ProviderTermsQuery>;
    },
    Models(variables?: ModelsQueryVariables, options?: C): Promise<ModelsQuery> {
      return requester<ModelsQuery, ModelsQueryVariables>(ModelsDocument, variables, options) as Promise<ModelsQuery>;
    },
    GetNotifications(variables: GetNotificationsQueryVariables, options?: C): Promise<GetNotificationsQuery> {
      return requester<GetNotificationsQuery, GetNotificationsQueryVariables>(GetNotificationsDocument, variables, options) as Promise<GetNotificationsQuery>;
    },
    MarkNotificationRead(variables: MarkNotificationReadMutationVariables, options?: C): Promise<MarkNotificationReadMutation> {
      return requester<MarkNotificationReadMutation, MarkNotificationReadMutationVariables>(MarkNotificationReadDocument, variables, options) as Promise<MarkNotificationReadMutation>;
    },
    MarkAllNotificationsRead(variables?: MarkAllNotificationsReadMutationVariables, options?: C): Promise<MarkAllNotificationsReadMutation> {
      return requester<MarkAllNotificationsReadMutation, MarkAllNotificationsReadMutationVariables>(MarkAllNotificationsReadDocument, variables, options) as Promise<MarkAllNotificationsReadMutation>;
    },
    GetCheckoutProviders(variables: GetCheckoutProvidersQueryVariables, options?: C): Promise<GetCheckoutProvidersQuery> {
      return requester<GetCheckoutProvidersQuery, GetCheckoutProvidersQueryVariables>(GetCheckoutProvidersDocument, variables, options) as Promise<GetCheckoutProvidersQuery>;
    },
    GetPipelines(variables?: GetPipelinesQueryVariables, options?: C): Promise<GetPipelinesQuery> {
      return requester<GetPipelinesQuery, GetPipelinesQueryVariables>(GetPipelinesDocument, variables, options) as Promise<GetPipelinesQuery>;
    },
    GetPipelineSlugAliases(variables?: GetPipelineSlugAliasesQueryVariables, options?: C): Promise<GetPipelineSlugAliasesQuery> {
      return requester<GetPipelineSlugAliasesQuery, GetPipelineSlugAliasesQueryVariables>(GetPipelineSlugAliasesDocument, variables, options) as Promise<GetPipelineSlugAliasesQuery>;
    },
    GetPipelinesList(variables?: GetPipelinesListQueryVariables, options?: C): Promise<GetPipelinesListQuery> {
      return requester<GetPipelinesListQuery, GetPipelinesListQueryVariables>(GetPipelinesListDocument, variables, options) as Promise<GetPipelinesListQuery>;
    },
    SearchPipelines(variables?: SearchPipelinesQueryVariables, options?: C): Promise<SearchPipelinesQuery> {
      return requester<SearchPipelinesQuery, SearchPipelinesQueryVariables>(SearchPipelinesDocument, variables, options) as Promise<SearchPipelinesQuery>;
    },
    GetPipelineBySlug(variables: GetPipelineBySlugQueryVariables, options?: C): Promise<GetPipelineBySlugQuery> {
      return requester<GetPipelineBySlugQuery, GetPipelineBySlugQueryVariables>(GetPipelineBySlugDocument, variables, options) as Promise<GetPipelineBySlugQuery>;
    },
    EstimatePipelineCost(variables: EstimatePipelineCostQueryVariables, options?: C): Promise<EstimatePipelineCostQuery> {
      return requester<EstimatePipelineCostQuery, EstimatePipelineCostQueryVariables>(EstimatePipelineCostDocument, variables, options) as Promise<EstimatePipelineCostQuery>;
    },
    PipelineModels(variables: PipelineModelsQueryVariables, options?: C): Promise<PipelineModelsQuery> {
      return requester<PipelineModelsQuery, PipelineModelsQueryVariables>(PipelineModelsDocument, variables, options) as Promise<PipelineModelsQuery>;
    },
    PipelinePricing(variables?: PipelinePricingQueryVariables, options?: C): Promise<PipelinePricingQuery> {
      return requester<PipelinePricingQuery, PipelinePricingQueryVariables>(PipelinePricingDocument, variables, options) as Promise<PipelinePricingQuery>;
    },
    RunPipeline(variables: RunPipelineMutationVariables, options?: C): Promise<RunPipelineMutation> {
      return requester<RunPipelineMutation, RunPipelineMutationVariables>(RunPipelineDocument, variables, options) as Promise<RunPipelineMutation>;
    },
    ImprovePrompt(variables: ImprovePromptMutationVariables, options?: C): Promise<ImprovePromptMutation> {
      return requester<ImprovePromptMutation, ImprovePromptMutationVariables>(ImprovePromptDocument, variables, options) as Promise<ImprovePromptMutation>;
    },
    CancelPipelineRun(variables: CancelPipelineRunMutationVariables, options?: C): Promise<CancelPipelineRunMutation> {
      return requester<CancelPipelineRunMutation, CancelPipelineRunMutationVariables>(CancelPipelineRunDocument, variables, options) as Promise<CancelPipelineRunMutation>;
    },
    GetPipelineRun(variables: GetPipelineRunQueryVariables, options?: C): Promise<GetPipelineRunQuery> {
      return requester<GetPipelineRunQuery, GetPipelineRunQueryVariables>(GetPipelineRunDocument, variables, options) as Promise<GetPipelineRunQuery>;
    },
    GetDashboardRun(variables: GetDashboardRunQueryVariables, options?: C): Promise<GetDashboardRunQuery> {
      return requester<GetDashboardRunQuery, GetDashboardRunQueryVariables>(GetDashboardRunDocument, variables, options) as Promise<GetDashboardRunQuery>;
    },
    GetPipelineRuns(variables?: GetPipelineRunsQueryVariables, options?: C): Promise<GetPipelineRunsQuery> {
      return requester<GetPipelineRunsQuery, GetPipelineRunsQueryVariables>(GetPipelineRunsDocument, variables, options) as Promise<GetPipelineRunsQuery>;
    },
    GetDashboardRuns(variables?: GetDashboardRunsQueryVariables, options?: C): Promise<GetDashboardRunsQuery> {
      return requester<GetDashboardRunsQuery, GetDashboardRunsQueryVariables>(GetDashboardRunsDocument, variables, options) as Promise<GetDashboardRunsQuery>;
    },
    GetPipelineRunsBySlug(variables: GetPipelineRunsBySlugQueryVariables, options?: C): Promise<GetPipelineRunsBySlugQuery> {
      return requester<GetPipelineRunsBySlugQuery, GetPipelineRunsBySlugQueryVariables>(GetPipelineRunsBySlugDocument, variables, options) as Promise<GetPipelineRunsBySlugQuery>;
    },
    GetActivePipelineRuns(variables?: GetActivePipelineRunsQueryVariables, options?: C): Promise<GetActivePipelineRunsQuery> {
      return requester<GetActivePipelineRunsQuery, GetActivePipelineRunsQueryVariables>(GetActivePipelineRunsDocument, variables, options) as Promise<GetActivePipelineRunsQuery>;
    },
    SetRunShare(variables: SetRunShareMutationVariables, options?: C): Promise<SetRunShareMutation> {
      return requester<SetRunShareMutation, SetRunShareMutationVariables>(SetRunShareDocument, variables, options) as Promise<SetRunShareMutation>;
    },
    GetDispatchBlocks(variables?: GetDispatchBlocksQueryVariables, options?: C): Promise<GetDispatchBlocksQuery> {
      return requester<GetDispatchBlocksQuery, GetDispatchBlocksQueryVariables>(GetDispatchBlocksDocument, variables, options) as Promise<GetDispatchBlocksQuery>;
    },
    GetShare(variables: GetShareQueryVariables, options?: C): Promise<GetShareQuery> {
      return requester<GetShareQuery, GetShareQueryVariables>(GetShareDocument, variables, options) as Promise<GetShareQuery>;
    },
    OfficialShares(variables?: OfficialSharesQueryVariables, options?: C): Promise<OfficialSharesQuery> {
      return requester<OfficialSharesQuery, OfficialSharesQueryVariables>(OfficialSharesDocument, variables, options) as Promise<OfficialSharesQuery>;
    },
    GetMyStyleKits(variables?: GetMyStyleKitsQueryVariables, options?: C): Promise<GetMyStyleKitsQuery> {
      return requester<GetMyStyleKitsQuery, GetMyStyleKitsQueryVariables>(GetMyStyleKitsDocument, variables, options) as Promise<GetMyStyleKitsQuery>;
    },
    GetAvailableStyleKits(variables?: GetAvailableStyleKitsQueryVariables, options?: C): Promise<GetAvailableStyleKitsQuery> {
      return requester<GetAvailableStyleKitsQuery, GetAvailableStyleKitsQueryVariables>(GetAvailableStyleKitsDocument, variables, options) as Promise<GetAvailableStyleKitsQuery>;
    },
    GetBuiltinStylePresets(variables?: GetBuiltinStylePresetsQueryVariables, options?: C): Promise<GetBuiltinStylePresetsQuery> {
      return requester<GetBuiltinStylePresetsQuery, GetBuiltinStylePresetsQueryVariables>(GetBuiltinStylePresetsDocument, variables, options) as Promise<GetBuiltinStylePresetsQuery>;
    },
    GetStyleKitById(variables: GetStyleKitByIdQueryVariables, options?: C): Promise<GetStyleKitByIdQuery> {
      return requester<GetStyleKitByIdQuery, GetStyleKitByIdQueryVariables>(GetStyleKitByIdDocument, variables, options) as Promise<GetStyleKitByIdQuery>;
    },
    CreateStyleKit(variables: CreateStyleKitMutationVariables, options?: C): Promise<CreateStyleKitMutation> {
      return requester<CreateStyleKitMutation, CreateStyleKitMutationVariables>(CreateStyleKitDocument, variables, options) as Promise<CreateStyleKitMutation>;
    },
    UpdateStyleKit(variables: UpdateStyleKitMutationVariables, options?: C): Promise<UpdateStyleKitMutation> {
      return requester<UpdateStyleKitMutation, UpdateStyleKitMutationVariables>(UpdateStyleKitDocument, variables, options) as Promise<UpdateStyleKitMutation>;
    },
    DeleteStyleKit(variables: DeleteStyleKitMutationVariables, options?: C): Promise<DeleteStyleKitMutation> {
      return requester<DeleteStyleKitMutation, DeleteStyleKitMutationVariables>(DeleteStyleKitDocument, variables, options) as Promise<DeleteStyleKitMutation>;
    },
    WatchPipelineRun(variables: WatchPipelineRunSubscriptionVariables, options?: C): AsyncIterable<WatchPipelineRunSubscription> {
      return requester<WatchPipelineRunSubscription, WatchPipelineRunSubscriptionVariables>(WatchPipelineRunDocument, variables, options) as AsyncIterable<WatchPipelineRunSubscription>;
    },
    WatchActivePipelineRuns(variables?: WatchActivePipelineRunsSubscriptionVariables, options?: C): AsyncIterable<WatchActivePipelineRunsSubscription> {
      return requester<WatchActivePipelineRunsSubscription, WatchActivePipelineRunsSubscriptionVariables>(WatchActivePipelineRunsDocument, variables, options) as AsyncIterable<WatchActivePipelineRunsSubscription>;
    },
    WatchPipelineRunsBySlug(variables: WatchPipelineRunsBySlugSubscriptionVariables, options?: C): AsyncIterable<WatchPipelineRunsBySlugSubscription> {
      return requester<WatchPipelineRunsBySlugSubscription, WatchPipelineRunsBySlugSubscriptionVariables>(WatchPipelineRunsBySlugDocument, variables, options) as AsyncIterable<WatchPipelineRunsBySlugSubscription>;
    },
    WatchPipelineRunCountBySlug(variables: WatchPipelineRunCountBySlugSubscriptionVariables, options?: C): AsyncIterable<WatchPipelineRunCountBySlugSubscription> {
      return requester<WatchPipelineRunCountBySlugSubscription, WatchPipelineRunCountBySlugSubscriptionVariables>(WatchPipelineRunCountBySlugDocument, variables, options) as AsyncIterable<WatchPipelineRunCountBySlugSubscription>;
    },
    WatchNotifications(variables: WatchNotificationsSubscriptionVariables, options?: C): AsyncIterable<WatchNotificationsSubscription> {
      return requester<WatchNotificationsSubscription, WatchNotificationsSubscriptionVariables>(WatchNotificationsDocument, variables, options) as AsyncIterable<WatchNotificationsSubscription>;
    },
    WatchBillingUpdates(variables?: WatchBillingUpdatesSubscriptionVariables, options?: C): AsyncIterable<WatchBillingUpdatesSubscription> {
      return requester<WatchBillingUpdatesSubscription, WatchBillingUpdatesSubscriptionVariables>(WatchBillingUpdatesDocument, variables, options) as AsyncIterable<WatchBillingUpdatesSubscription>;
    },
    GetMyApiKeys(variables: GetMyApiKeysQueryVariables, options?: C): Promise<GetMyApiKeysQuery> {
      return requester<GetMyApiKeysQuery, GetMyApiKeysQueryVariables>(GetMyApiKeysDocument, variables, options) as Promise<GetMyApiKeysQuery>;
    },
    CreatePersonalAccessToken(variables: CreatePersonalAccessTokenMutationVariables, options?: C): Promise<CreatePersonalAccessTokenMutation> {
      return requester<CreatePersonalAccessTokenMutation, CreatePersonalAccessTokenMutationVariables>(CreatePersonalAccessTokenDocument, variables, options) as Promise<CreatePersonalAccessTokenMutation>;
    },
    RevokePersonalAccessToken(variables: RevokePersonalAccessTokenMutationVariables, options?: C): Promise<RevokePersonalAccessTokenMutation> {
      return requester<RevokePersonalAccessTokenMutation, RevokePersonalAccessTokenMutationVariables>(RevokePersonalAccessTokenDocument, variables, options) as Promise<RevokePersonalAccessTokenMutation>;
    },
    GetCurrentUser(variables?: GetCurrentUserQueryVariables, options?: C): Promise<GetCurrentUserQuery> {
      return requester<GetCurrentUserQuery, GetCurrentUserQueryVariables>(GetCurrentUserDocument, variables, options) as Promise<GetCurrentUserQuery>;
    },
    GetMyAuditEvents(variables: GetMyAuditEventsQueryVariables, options?: C): Promise<GetMyAuditEventsQuery> {
      return requester<GetMyAuditEventsQuery, GetMyAuditEventsQueryVariables>(GetMyAuditEventsDocument, variables, options) as Promise<GetMyAuditEventsQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;