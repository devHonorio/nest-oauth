interface UserProps {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  profilePicture?: string;
  features: [];
}

export class User {
  private props: UserProps;

  constructor(props: UserProps) {
    this.props = props;
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string {
    return this.props.email;
  }

  get isAdmin(): boolean {
    return this.props.isAdmin;
  }

  get profilePicture(): string | undefined {
    return this.props.profilePicture;
  }

  get features(): [] {
    return this.props.features;
  }
}
